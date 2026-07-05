const { Worker } = require("bullmq");
const os = require("os");

const connection = require("../config/redis");
const prisma = require("../config/prisma");

const hostname = os.hostname();

const worker = new Worker(
  "jobs",
  async (bullJob) => {
    const { jobId } = bullJob.data;

    // Find Job
    const job = await prisma.job.findUnique({
      where: {
        id: jobId,
      },
    });

    if (!job) return;

    // Find or Create Worker
    let workerRecord = await prisma.worker.findFirst({
      where: {
        hostname,
      },
    });

    if (!workerRecord) {
      workerRecord = await prisma.worker.create({
        data: {
          hostname,
          status: "ONLINE",
        },
      });
    }

    // Create Execution Record
    const execution = await prisma.jobExecution.create({
      data: {
        jobId: job.id,
        workerId: workerRecord.id,
        startedAt: new Date(),
        success: false,
      },
    });

    try {
      console.log(`🚀 Processing ${job.name}`);

      // Mark Job Running
      await prisma.job.update({
        where: {
          id: job.id,
        },
        data: {
          status: "RUNNING",
          startedAt: new Date(),
        },
      });

      // Simulate Processing
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // Simulate Failure
      if (job.name === "Fail Job") {
        throw new Error("Simulated Failure");
      }

      // Mark Job Completed
      await prisma.job.update({
        where: {
          id: job.id,
        },
        data: {
          status: "COMPLETED",
          completedAt: new Date(),
        },
      });

      // Update Queue Stats
      await prisma.queue.update({
        where: {
          id: job.queueId,
        },
        data: {
          processedJobs: {
            increment: 1,
          },
        },
      });

      // Update Execution
      await prisma.jobExecution.update({
        where: {
          id: execution.id,
        },
        data: {
          finishedAt: new Date(),
          success: true,
        },
      });

      // Add Log
      await prisma.jobLog.create({
        data: {
          jobId: job.id,
          message: "Job completed successfully",
        },
      });

      console.log(`✅ Completed ${job.name}`);
    } catch (err) {
      console.log(`❌ Failed ${job.name}`);

      // Update Execution
      await prisma.jobExecution.update({
        where: {
          id: execution.id,
        },
        data: {
          finishedAt: new Date(),
          success: false,
        },
      });

      // Save Log
      await prisma.jobLog.create({
        data: {
          jobId: job.id,
          message: err.message,
        },
      });

      // Update Job
      const updatedJob = await prisma.job.update({
        where: {
          id: job.id,
        },
        data: {
          retryCount: {
            increment: 1,
          },
          status: "FAILED",
        },
      });

      // Retry if attempts remain
      if (updatedJob.retryCount < updatedJob.maxRetries) {
        console.log(`🔄 Retrying ${job.name}`);

        await prisma.job.update({
          where: {
            id: job.id,
          },
          data: {
            status: "QUEUED",
          },
        });

        throw err;
      }

      // Dead Letter Queue
      console.log(`💀 Moving ${job.name} to Dead Letter Queue`);

      await prisma.deadLetterQueue.create({
        data: {
          jobId: job.id,
          reason: err.message,
        },
      });

      // Update Failed Count
      await prisma.queue.update({
        where: {
          id: job.queueId,
        },
        data: {
          failedJobs: {
            increment: 1,
          },
        },
      });
    }
  },
  {
    connection,
    concurrency: 5,
  }
);

worker.on("completed", (job) => {
  console.log(`🎉 BullMQ completed Job ${job.id}`);
});

worker.on("failed", (job, err) => {
  console.log(`⚠️ BullMQ failed Job ${job?.id}`);
  console.log(err.message);
});

worker.on("error", (err) => {
  console.error("❌ Worker Error:", err.message);
});

console.log("🟢 BullMQ Worker Started");

module.exports = worker;