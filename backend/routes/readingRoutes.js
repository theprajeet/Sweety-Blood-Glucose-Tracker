const express = require("express");
const router = express.Router();
const requireAuth = require("../middlewares/authMiddleware");
const readingController = require("../controllers/readingController");

router.use(requireAuth);

router.get("/", readingController.getReadings);
router.post("/", readingController.createReading);
router.put("/:id", readingController.updateReading);
router.delete("/:id", readingController.deleteReading);

module.exports = router;