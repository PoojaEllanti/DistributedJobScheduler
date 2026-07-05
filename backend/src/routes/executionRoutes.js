const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {

    getExecutions

} = require("../controllers/executionController");

router.get("/", auth, getExecutions);

module.exports = router;