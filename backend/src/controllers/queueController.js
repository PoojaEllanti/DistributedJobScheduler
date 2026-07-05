const prisma = require("../config/prisma");

// Create Queue
exports.createQueue = async (req, res) => {
  try {
    const {
      name,
      description,
      priority,
      concurrency,
      maxRetries,
      projectId,
    } = req.body;

    const queue = await prisma.queue.create({
      data: {
        name,
        description,
        priority,
        concurrency,
        maxRetries,
        projectId,
      },
    });

    res.status(201).json(queue);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Get Queues
exports.getQueues = async (req, res) => {
  try {
    const { projectId } = req.params;

    const queues = await prisma.queue.findMany({
      where: {
        projectId,
      },
      include: {
        jobs: true,
      },
    });

    res.json(queues);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Pause Queue
exports.pauseQueue = async (req, res) => {
  try {
    const queue = await prisma.queue.update({
      where: {
        id: req.params.id,
      },
      data: {
        isPaused: true,
      },
    });

    res.json(queue);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Resume Queue
exports.resumeQueue = async (req, res) => {
  try {
    const queue = await prisma.queue.update({
      where: {
        id: req.params.id,
      },
      data: {
        isPaused: false,
      },
    });

    res.json(queue);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Queue Stats
exports.queueStats = async (req, res) => {
  try {
    const queue = await prisma.queue.findUnique({
      where: {
        id: req.params.id,
      },
      select: {
        processedJobs: true,
        failedJobs: true,
        concurrency: true,
        priority: true,
        isPaused: true,
      },
    });

    res.json(queue);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};