const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  createQueue,
  getQueues,
  pauseQueue,
  resumeQueue,
  queueStats,
} = require("../controllers/queueController");

router.post("/", auth, createQueue);

router.get("/:projectId", auth, getQueues);

router.patch("/:id/pause", auth, pauseQueue);

router.patch("/:id/resume", auth, resumeQueue);

router.get("/:id/stats", auth, queueStats);

module.exports = router;