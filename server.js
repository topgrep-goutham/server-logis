import express from "express";
import cors from "cors";
import flightRoutes from "./routes/flights.js";

const app = express();

// Enable CORS for your client URL (or '*' for all origins)
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST"]
  })
);

app.use(express.json());

app.use("/api/flights", flightRoutes);

app.get("/", (req, res) => {
  res.send("Server is running!");
});

export default app;