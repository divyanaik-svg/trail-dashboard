# Annotated Prompt Library
Prompts actually used (or their direct equivalents) across Plan Mode and Edit Mode
for the PNW Trail Conditions Dashboard, with notes on why each was framed the way
it was and what it produced.

---

### 1. Idea Stress-Test (Module 8, Lesson 8.2)
```
I have an idea for a software product. Help me stress-test it.
My idea: [2-3 sentence description]
1. Identify the assumptions I am making that could be wrong
2. Ask me the 5 questions you would need answered before recommending I build this
3. Based on my answers, identify the riskiest part of this idea
4. Suggest the smallest possible version that would validate the core assumption
Be critical — I want honest analysis, not encouragement.
```
**Why this framing:** "Be critical" at the end matters — without it, the model
defaults to encouragement. This surfaced the WTA-API assumption as the riskiest
part before any code was written, which reshaped the entire data model.

---

### 2. Requirements Clarification (Module 6, Lesson 6.7)
```
I need to build: [feature]
Please act as a senior product manager and ask me the questions I need to
answer before this can be implemented. Focus on:
- Ambiguities in what I have described
- Missing information that would affect the architecture
- Edge cases I have not considered
- Decisions I need to make before development starts
After I answer, produce a requirements specification a developer could
implement without asking me anything further.
```
**Why this framing:** "Act as a senior product manager" changes the tone of the
questions from generic to architecture-relevant — it asked specifically about
the WTA fallback strategy and what "done" means for grading, not just UI details.

---

### 3. PRD Generation (Module 8, Lesson 8.3)
```
Here is my Idea Brief: [paste]
Generate a complete PRD using this structure:
1. Problem Statement 2. Target Users 3. User Stories
4. Core Features (table: Feature | Description | Priority)
5. Non-Functional Requirements 6. Out of Scope (5+ items)
7. Success Metrics 8. Open Questions 9. Constraints
Then identify the 3 riskiest assumptions and any untestable user story.
```
**Why this framing:** Requiring a table for Core Features (not prose) made every
feature immediately scannable and forced a priority decision per row instead of
a vague feature list.

---

### 4. Architecture Generation (Module 8, Lesson 8.4 / Module 6, Lesson 6.5)
```
Here is the PRD: [paste]
Generate a technical architecture document:
1. TECH STACK 2. SYSTEM COMPONENTS (name, path, one-sentence responsibility)
3. DATA MODEL (fields, types, relationships) 4. API DESIGN (method/path/auth/req/res)
5. IMPLEMENTATION SEQUENCE in phases 6. TOP 3 RISKS
```
**Why this framing:** Forcing "one-sentence responsibility" per component is the
single highest-leverage constraint in the whole workflow — it caught early that
`weatherService` needed to be its own file (not folded into the trails route)
specifically so a future live-NOAA swap touches one file, not three.

---

### 5. Text Wireframe (Module 8, Lesson 8.5)
```
Based on the PRD and architecture, create text wireframes for [screens].
For each: layout, header, main content, sidebar, key interactive elements,
empty state. Format as SCREEN NAME → ASCII layout → Component list.
```
**Why this framing:** The explicit "empty state" requirement in the prompt is
why `EmptyState.tsx` exists as a first-class atomic component instead of being
bolted on later — it was in the plan before a single component was built.

---

### 6. Vibe Coding Spec Generation (Module 6, Lesson 6.8)
```
Based on our planning discussion, generate a complete vibe coding spec:
1. Overview 2. Tech stack w/ rationale 3. Architecture 4. Data model
5. API design 6. Implementation tasks in dependency order, as Cursor
Composer prompts 7. Out of scope 8. Open questions
Make each task specific enough to paste directly into Composer.
```
**Why this framing:** "Paste directly into Composer" is the test that keeps
tasks atomic — e.g. Task 9 (FilterBar) and Task 11 (TrailCard) were split into
separate tasks specifically because they touch different files and have
independent success criteria, per the Module 6 atomic-task checklist.

---

### 7. Backend Generation Template (Module 8, Lesson 8.6)
```
Tech stack: Node.js 20, Express 4.
TASK: Create the [LAYER] for [ENTITY/FEATURE].
CONSTRAINTS: no business logic in controllers; return consistent error
format { error, code }; all async functions use try/catch.
Output: complete file. No placeholders.
```
**Why this framing:** The explicit error-format constraint is why every route
in `trails.js` returns the same `{ error, code }` shape on failure — this was
decided once, in the prompt, rather than improvised per-endpoint.

---

### 8. AI Code Review Prompt (Module 8, Lesson 8.8)
```
You are a senior security and code quality engineer.
Review [file] for: SECURITY, ERROR HANDLING, EDGE CASES, PERFORMANCE.
Rate severity: Critical/High/Medium/Low. Provide the specific fix.
Do not comment on style or naming.
```
**Why this framing:** "Do not comment on style or naming" keeps the review
focused on things that actually break in production — this is what flagged
that `/api/trails/:id/history` needed an explicit 404 for unknown trail ids
instead of silently returning an empty array (which would look identical to
"trail exists but has no reports").
