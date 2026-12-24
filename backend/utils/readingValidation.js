const SLOT_LABELS = {
	morning_fasting: "Morning (fasting)",
	after_breakfast: "After breakfast",
	after_lunch: "After lunch",
	after_dinner: "After dinner",
};

const VALID_SLOTS = Object.keys(SLOT_LABELS);

function getTodayString() {
	const d = new Date();
	const y = d.getFullYear();
	const m = String(d.getMonth() + 1).padStart(2, "0");
	const day = String(d.getDate()).padStart(2, "0");
	return `${y}-${m}-${day}`;
}

function validateReadingInput({ reading_date, slot, value }) {
	if (!reading_date || !/^\d{4}-\d{2}-\d{2}$/.test(reading_date)) {
		return "Please provide a valid date (YYYY-MM-DD).";
	}
	if (reading_date > getTodayString()) {
		return "Date cannot be in the future.";
	}
	if (!slot || !VALID_SLOTS.includes(slot)) {
		return "Please select a valid time slot.";
	}
	if (value === undefined || value === null || value === "") {
		return "Please enter a glucose value.";
	}
	const numValue = Number(value);
	if (!Number.isInteger(numValue) || numValue < 40 || numValue > 600) {
		return "Value must be between 40 and 600 mg/dl.";
	}
	return null;
}

module.exports = { SLOT_LABELS, VALID_SLOTS, validateReadingInput };