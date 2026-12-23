const ReadingModel = require("../models/readingModel");
const { SLOT_LABELS, validateReadingInput } = require("../utils/readingValidation");

const getReadings = async (req, res) => {
  try {
    const readings = await ReadingModel.getReadingsByUserAndDate(req.user.id, req.query.date);
    res.json({ readings });
  } catch (err) {
    console.error("Get readings error:", err.message);
    res.status(500).json({ error: "Server error while fetching readings." });
  }
};

const createReading = async (req, res) => {
  try {
    const userId = req.user.id;
    const { reading_date, slot, value } = req.body;

    const validationError = validateReadingInput({ reading_date, slot, value });
    if (validationError) return res.status(400).json({ error: validationError });

    const dailyCount = await ReadingModel.countByUserAndDate(userId, reading_date);
    if (dailyCount >= 4) {
      return res.status(400).json({ error: "You can add only 4 readings per day." });
    }

    const existingSlot = await ReadingModel.findByUserDateAndSlot(userId, reading_date, slot);
    if (existingSlot) {
      return res
        .status(409)
        .json({ error: `You already have an ${SLOT_LABELS[slot]} reading for this date.` });
    }

    const reading = await ReadingModel.createReading(userId, reading_date, slot, Number(value));
    res.status(201).json({ reading });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({
        error: `You already have a ${SLOT_LABELS[req.body.slot] || "slot"} reading for this date.`,
      });
    }
    console.error("Create reading error:", err.message);
    res.status(500).json({ error: "Server error while adding reading." });
  }
};

const updateReading = async (req, res) => {
  try {
    const userId = req.user.id;
    const readingId = req.params.id;
    const { reading_date, slot, value } = req.body;

    const existing = await ReadingModel.getReadingById(readingId, userId);
    if (!existing) return res.status(404).json({ error: "Reading not found." });

    const validationError = validateReadingInput({ reading_date, slot, value });
    if (validationError) return res.status(400).json({ error: validationError });

    if (reading_date !== existing.reading_date) {
      const targetDayCount = await ReadingModel.countByUserAndDate(userId, reading_date);
      if (targetDayCount >= 4) {
        return res.status(400).json({ error: "You can add only 4 readings per day." });
      }
    }

    if (reading_date !== existing.reading_date || slot !== existing.slot) {
      const duplicate = await ReadingModel.findByUserDateAndSlot(userId, reading_date, slot);
      if (duplicate && String(duplicate.id) !== String(readingId)) {
        return res
          .status(409)
          .json({ error: `You already have an ${SLOT_LABELS[slot]} reading for this date.` });
      }
    }

    const updated = await ReadingModel.updateReading(
      readingId,
      userId,
      reading_date,
      slot,
      Number(value)
    );
    res.json({ reading: updated });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({
        error: `You already have a ${SLOT_LABELS[req.body.slot] || "slot"} reading for this date.`,
      });
    }
    console.error("Update reading error:", err.message);
    res.status(500).json({ error: "Server error while updating reading." });
  }
};

const deleteReading = async (req, res) => {
  try {
    const deleted = await ReadingModel.deleteReading(req.params.id, req.user.id);
    if (!deleted) return res.status(404).json({ error: "Reading not found." });
    res.json({ message: "Reading deleted.", id: deleted.id });
  } catch (err) {
    console.error("Delete reading error:", err.message);
    res.status(500).json({ error: "Server error while deleting reading." });
  }
};

module.exports = { getReadings, createReading, updateReading, deleteReading };