const express = require("express");
const router = express.Router();
const jobQueue = require("../queue");

router.post("/", async (req, res) => {
  const { name, payload } = req.body;

  if (!name) return res.status(400).json({ error: "Job name is required" });

  const job = await jobQueue.add(name, payload || {});
  res.status(201).json({ message: "Job created", jobId: job.id });
});

module.exports = router;
