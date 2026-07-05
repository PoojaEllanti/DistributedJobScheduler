const prisma = require("../config/prisma");

exports.getDashboard = async (req, res) => {
  try {
    const [
      totalProjects,
      totalQueues,
      totalJobs,
      completedJobs,
      failedJobs,
      queuedJobs,
      runningJobs,
      workers,
      deadLetterJobs,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.queue.count(),
      prisma.job.count(),
      prisma.job.count({
        where: { status: "COMPLETED" },
      }),
      prisma.job.count({
        where: { status: "FAILED" },
      }),
      prisma.job.count({
        where: { status: "QUEUED" },
      }),
      prisma.job.count({
        where: { status: "RUNNING" },
      }),
      prisma.worker.count(),
      prisma.deadLetterQueue.count(),
    ]);

    res.json({
      totalProjects,
      totalQueues,
      totalJobs,
      completedJobs,
      failedJobs,
      queuedJobs,
      runningJobs,
      activeWorkers: workers,
      deadLetterJobs,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};