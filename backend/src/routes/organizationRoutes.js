const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  createOrganization,
  getOrganizations,
} = require("../controllers/organizationController");

router.post("/", auth, createOrganization);
router.get("/", auth, getOrganizations);

module.exports = router;