const { Worker } = require("bullmq");
const { createClient } = require("ioredis");

const connection = new createClient({
  host: "127.0.0.1",
  port: 6379,
});

const worker = new Worker(
  "jobQueue",
  async (job) => {
    console.log(`Processing job: ${job.id}`);
    // Simulate work
    await new Promise((r) => setTimeout(r, 2000));
    console.log(`Job ${job.id} done!`);
  },
  { connection }
);

worker.on("completed", (job) => console.log(`✅ Job ${job.id} completed`));
worker.on("failed", (job, err) => console.log(`❌ Job ${job.id} failed: ${err}`));
