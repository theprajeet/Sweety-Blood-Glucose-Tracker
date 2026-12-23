const express = require("express");
const router = express.Router();
const requireAuth = require("../middlewares/authMiddleware");
const reportController = require("../controllers/reportController");

router.use(requireAuth);

router.get("/", reportController.getReports);

module.exports = router;