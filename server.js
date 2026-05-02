const express = require("express");
const ping = require("ping");
const cors = require("cors");

const app = express();
app.use(cors());

const devices = [
  { name: "Google", ip: "8.8.8.8" },
  { name: "Router", ip: "192.168.1.1" }
];

app.get("/status", async (req, res) => {
  const results = [];

  for (let device of devices) {
    const response = await ping.promise.probe(device.ip);
    results.push({
      name: device.name,
      ip: device.ip,
      alive: response.alive,
      time: response.time
    });
  }

  res.json(results);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});