const express = require("express");
const requireAuth = require("../middlewares/authMiddleware");
const readingController = require("../controllers/readingController");

const router = express.Router();

router.use(requireAuth);

router.get("/", readingController.getReadings);
router.post("/", readingController.createReading);
router.put("/:id", readingController.updateReading);
router.delete("/:id", readingController.deleteReading);

module.exports = router;