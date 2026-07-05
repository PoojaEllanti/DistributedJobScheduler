const prisma = require("../config/prisma");
const os = require("os");

const hostname = os.hostname();

async function sendHeartbeat() {
    try {

        // Find or create the worker
        let worker = await prisma.worker.findFirst({
            where: {
                hostname
            }
        });

        if (!worker) {
            worker = await prisma.worker.create({
                data: {
                    hostname,
                    status: "ONLINE"
                }
            });
        }

        // Update or create heartbeat
        await prisma.workerHeartbeat.upsert({

            where: {
                workerId: worker.id
            },

            update: {
                lastSeen: new Date()
            },

            create: {
                workerId: worker.id,
                lastSeen: new Date()
            }

        });

    } catch (err) {

        console.log(err.message);

    }
}

setInterval(sendHeartbeat, 5000);

console.log(`❤️ Heartbeat Started (${hostname})`);