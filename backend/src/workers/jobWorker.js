const prisma = require("../config/prisma");

async function processJobs() {

    try {

        const job = await prisma.job.findFirst({

            where: {
                status: "QUEUED"
            },

            orderBy: {
                createdAt: "asc"
            }

        });

        if (!job) return;

        console.log(`📦 Processing Job: ${job.name}`);

        await prisma.job.update({

            where: {
                id: job.id
            },

            data: {
                status: "RUNNING",
                startedAt: new Date()
            }

        });

        // Simulate processing

        await new Promise(resolve => setTimeout(resolve,3000));

        await prisma.job.update({

            where:{
                id:job.id
            },

            data:{
                status:"COMPLETED",
                completedAt:new Date()
            }

        });

        await prisma.queue.update({

            where:{
                id:job.queueId
            },

            data:{
                processedJobs:{
                    increment:1
                }
            }

        });

        console.log(`✅ Completed ${job.name}`);

    }

    catch(err){

        console.log(err);

    }

}

setInterval(processJobs,5000);