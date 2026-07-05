const prisma = require("../config/prisma");

exports.getExecutions = async (req, res) => {

    try {

        const executions = await prisma.jobExecution.findMany({

            include: {

                job: true,

                worker: true

            },

            orderBy: {

                startedAt: "desc"

            }

        });

        res.json(executions);

    } catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};