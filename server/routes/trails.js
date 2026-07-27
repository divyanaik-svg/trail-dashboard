import { Router } from "express";
import { listTrails, getTrailHistory, getTrailById } from "../services/trailDataService.js";
import { getWeatherForTrail } from "../services/weatherService.js";

const router = Router();

// GET /api/trails?region=&difficulty=&status=&search=
router.get("/", (req, res) => {
  const { region, difficulty, status, search } = req.query;
  const data = listTrails({ region, difficulty, status, search });
  res.json(data);
});

// GET /api/trails/:id/history
router.get("/:id/history", (req, res) => {
  const trail = getTrailById(req.params.id);
  if (!trail) {
    return res.status(404).json({ error: "Trail not found", code: "TRAIL_NOT_FOUND" });
  }
  res.json(getTrailHistory(req.params.id));
});

// GET /api/trails/:id/weather
router.get("/:id/weather", (req, res) => {
  const trail = getTrailById(req.params.id);
  if (!trail) {
    return res.status(404).json({ error: "Trail not found", code: "TRAIL_NOT_FOUND" });
  }
  const weather = getWeatherForTrail(req.params.id);
  if (!weather) {
    return res.status(404).json({ error: "No weather data for this trail", code: "WEATHER_NOT_FOUND" });
  }
  res.json(weather);
});

export default router;
