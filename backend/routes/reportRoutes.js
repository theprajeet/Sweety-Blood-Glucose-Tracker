const express = require("express");
const requireAuth = require("../middlewares/authMiddleware");
const reportController = require("../controllers/reportController");

const router = express.Router();

router.use(requireAuth);

router.get("/", reportController.getReports);

module.exports = router;