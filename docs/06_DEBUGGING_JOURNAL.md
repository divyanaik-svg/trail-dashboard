# Debugging Journal
Four real failures hit during this build, documented as they happened —
not reconstructed afterward.

---

## 1. Tailwind v4 broke the expected `init` workflow

**Symptom:** `npx tailwindcss init -p` failed with `npm error could not
determine executable to run`.

**Pattern identified:** Assumed Tailwind v3's CLI-first workflow
(`tailwind.config.js` + PostCSS plugin) without checking the installed
version. Tailwind v4 moved to a CSS-first config model and dropped the
standalone `init` CLI entry point entirely.

**Recovery applied:** Checked `node_modules/tailwindcss/package.json`,
confirmed v4.3.3 was installed, and switched approach: installed
`@tailwindcss/vite`, added it as a Vite plugin, and replaced the config file
with a single `@import "tailwindcss";` in `index.css`.

**Outcome:** Build succeeded on the next attempt. No config file needed at all.

---

## 2. `EADDRINUSE` on backend restart

**Symptom:** Starting the Express server threw `EADDRINUSE: address already
in use 0.0.0.0:3001`.

**Pattern identified:** An earlier command that appeared to time out had
actually succeeded in starting the server in the background before the
timeout — the process was still alive and holding the port. The error was
misleading: it looked like a crash, but was actually confirmation the server
was already running fine.

**Recovery applied:** Checked the error output as a signal rather than a
failure, then curl'd the port directly instead of restarting — confirmed the
existing process was healthy and serving real data.

**Outcome:** No fix needed; the "failure" was a false alarm caused by
misreading a background process's state. Lesson: check if something is
already working before trying to restart it.

---

## 3. Background server processes dying between commands

**Symptom:** A server started successfully in one step, but a `curl` in the
very next step got connection-refused — as if the process had never started.

**Pattern identified:** Backgrounding a process with `command &` inside a
sandboxed shell doesn't guarantee it survives past the end of that shell
invocation. `nohup` alone wasn't sufficient in this environment.

**Recovery applied:** Restarted the process using `setsid nohup <cmd> >
log 2>&1 < /dev/null &`, fully detaching it from the parent shell's session
and stdin, and re-verified with curl.

**Outcome:** Both the backend and the frontend preview server stayed alive
reliably across subsequent commands.

---

## 4. `vite preview` silently dropped the API proxy

**Symptom:** The dev server correctly proxied `/api/trails` to the backend,
but after building for production and running `vite preview`, the same
request returned connection failures (curl code `000`).

**Pattern identified:** Vite's `server.proxy` config only applies to `vite
dev`. `vite preview` — which serves the production build, the mode closer to
what a real deployment looks like — reads from a separate `preview.proxy`
key. This is a genuine, non-obvious gotcha: the two modes look similar but
don't share proxy config.

**Recovery applied:** Added a `preview: { proxy: { '/api': ... } }` block
alongside the existing `server.proxy` block in `vite.config.ts`, rebuilt, and
restarted the preview server.

**Outcome:** Confirmed with curl that `/api/trails` returned real trail data
through the preview server — the configuration now matches what a real
Vercel/Railway split deployment will need (frontend calling a backend URL).
