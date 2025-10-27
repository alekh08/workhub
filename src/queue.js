const { Queue } = require("bullmq");
const { createClient } = require("ioredis");

const Redis = require("ioredis");
const connection = new Redis({
  host: "127.0.0.1",
  port: 6379,
});

const jobQueue = new Queue("jobQueue", { connection });

module.exports = jobQueue;
