import { useEffect, useState } from "react";

const SLOTS = [
  { value: "morning_fasting", label: "Morning (fasting)" },
  { value: "after_breakfast", label: "After breakfast" },
  { value: "after_lunch", label: "After lunch" },
  { value: "after_dinner", label: "After dinner" },
];

const getTodayString = () => {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
};

function ReadingForm({ selectedDate, editingReading, onSave, onCancelEdit, serverError }) {
  const [form, setForm] = useState({
    reading_date: selectedDate,
    slot: "morning_fasting",
    value: "",
  });
  const [localError, setLocalError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editingReading) {
      setForm({
        reading_date: editingReading.reading_date,
        slot: editingReading.slot,
        value: String(editingReading.value),
      });
    } else {
      setForm((prev) => ({
        ...prev,
        reading_date: selectedDate,
        value: "",
      }));
    }
    setLocalError("");
  }, [editingReading, selectedDate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setLocalError("");
  };

  const validateClientSide = () => {
    if (!form.reading_date) {
      return "Please select a date.";
    }
    if (form.reading_date > getTodayString()) {
      return "Date cannot be in the future.";
    }
    if (form.value.trim() === "") {
      return "Please enter a glucose value.";
    }
    const num = Number(form.value);
    if (!Number.isInteger(num) || num < 40 || num > 600) {
      return "Value must be between 40 and 600 mg/dl.";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateClientSide();
    if (validationError) {
      setLocalError(validationError);
      return;
    }

    setSubmitting(true);
    const success = await onSave(
      {
        reading_date: form.reading_date,
        slot: form.slot,
        value: Number(form.value),
      },
      editingReading?.id
    );
    setSubmitting(false);

    if (success && !editingReading) {
      setForm((prev) => ({ ...prev, value: "" }));
    }
  };

  const errorToShow = localError || serverError;

  return (
    <div className="card">
      <div className="card-header">
        <h2>{editingReading ? "Edit Reading" : "Add Reading"}</h2>
        {editingReading && (
          <button type="button" className="btn-outline btn-sm" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>

      {errorToShow && <div className="error-banner">{errorToShow}</div>}

      <form onSubmit={handleSubmit} className="reading-form" noValidate>
        <label>
          Date
          <input
            type="date"
            name="reading_date"
            value={form.reading_date}
            max={getTodayString()}
            onChange={handleChange}
          />
        </label>

        <label>
          Time Slot
          <select name="slot" value={form.slot} onChange={handleChange}>
            {SLOTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          Glucose Value (mg/dl)
          <input
            type="number"
            name="value"
            value={form.value}
            onChange={handleChange}
            placeholder="40 – 600"
            step="1"
          />
        </label>

        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting
            ? "Saving..."
            : editingReading
            ? "Update Reading"
            : "Add Reading"}
        </button>
      </form>
    </div>
  );
}

export default ReadingForm;