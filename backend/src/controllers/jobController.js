const prisma = require("../config/prisma");
const jobQueue = require("../queues/jobQueue");

exports.createJob = async (req, res) => {
  try {
    const {
      name,
      payload,
      priority,
      queueId,
      maxRetries,
    } = req.body;

    const job = await prisma.job.create({
      data: {
        name,
        payload,
        priority,
        queueId,
        maxRetries,
      },
    });

    // Add job to BullMQ
    await jobQueue.add(
      "process-job",
      {
        jobId: job.id,
      },
      {
        attempts: job.maxRetries,
      }
    );

    res.status(201).json(job);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getJobs = async (req, res) => {
  try {
    const jobs = await prisma.job.findMany({
      where: {
        queueId: req.params.queueId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(jobs);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getJobs = async(req,res)=>{

    try{

        const jobs=await prisma.job.findMany({

            where:{

                queueId:req.params.queueId

            },

            orderBy:{

                createdAt:"desc"

            }

        });

        res.json(jobs);

    }

    catch(err){

        res.status(500).json({

            message:err.message

        });

    }

};

exports.createDelayedJob = async (req, res) => {
    try {

        const {
            name,
            payload,
            priority,
            queueId,
            maxRetries,
            delay
        } = req.body;

        const job = await prisma.job.create({
            data: {
                name,
                payload,
                priority,
                queueId,
                maxRetries,
                scheduledAt: new Date(Date.now() + delay)
            }
        });

        await jobQueue.add(
            "process-job",
            {
                jobId: job.id
            },
            {
                delay,
                attempts: maxRetries
            }
        );

        res.status(201).json(job);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

exports.createCronJob = async (req, res) => {
  try {
    const {
      name,
      payload,
      priority,
      queueId,
      maxRetries,
      cron,
    } = req.body;

    const job = await prisma.job.create({
      data: {
        name,
        payload,
        priority,
        queueId,
        maxRetries,
      },
    });

    await jobQueue.add(
      "process-job",
      {
        jobId: job.id,
      },
      {
        repeat: {
          pattern: cron,
        },
        attempts: maxRetries,
      }
    );

    res.status(201).json({
      message: "Cron Job Created",
      job,
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};