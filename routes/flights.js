import express from "express";
import axios from "axios";

const router = express.Router();
const API_KEY = process.env.AVIATIONSTACK_KEY;
const API_URL = "http://api.aviationstack.com/v1/flights";

console.log("API Key:", process.env.AVIATIONSTACK_KEY);

if (!API_KEY) {
  console.error("Missing AVIATIONSTACK_KEY in environment variables");
}

router.get("/arrival", async (req, res) => {
  const { airport } = req.query;
  if (!airport) return res.status(400).json({ error: "Airport code required" });

  try {
    const response = await axios.get(API_URL, {
      params: { access_key: API_KEY, arr_iata: airport, limit: 50 }
    });
    res.set("Access-Control-Allow-Origin", "*");
    res.json(response.data);
  } catch (err) {
    console.error("Error fetching arrivals:", err.message);
    res.set("Access-Control-Allow-Origin", "*");
    res.status(500).json({ error: "Failed to fetch arrival data" });
  }
});

router.get("/departure", async (req, res) => {
  const { airport } = req.query;
  if (!airport) return res.status(400).json({ error: "Airport code required" });

  try {
    const response = await axios.get(API_URL, {
      params: { access_key: API_KEY, dep_iata: airport, limit: 50 }
    });
    res.set("Access-Control-Allow-Origin", "*");
    res.json(response.data);
  } catch (err) {
    console.error("Error fetching departures:", err.message);
    res.set("Access-Control-Allow-Origin", "*");
    res.status(500).json({ error: "Failed to fetch departure data" });
  }
});

export default router;