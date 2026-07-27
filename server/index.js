import express from "express";
import cors from "cors";
import trailsRouter from "./routes/trails.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/trails", trailsRouter);

// Consistent error format for anything that slips through
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Trail dashboard API running on :${PORT}`));
