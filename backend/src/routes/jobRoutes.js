const router=require("express").Router();

const auth=require("../middleware/authMiddleware");
const {
    createJob,
    createDelayedJob,
    createCronJob,
    getJobs
} = require("../controllers/jobController");


router.post("/",auth,createJob);

router.get("/:queueId",auth,getJobs);
router.post("/delayed", auth, createDelayedJob);
router.post("/cron", auth, createCronJob);

module.exports=router;