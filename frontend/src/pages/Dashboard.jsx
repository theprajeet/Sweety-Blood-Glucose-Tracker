import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import ReadingForm from "../components/ReadingForm";
import ReportCard from "../components/ReportCard";

const SLOT_LABELS = {
  morning_fasting: "Morning (fasting)",
  after_breakfast: "After breakfast",
  after_lunch: "After lunch",
  after_dinner: "After dinner",
};

const getTodayString = () => {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
};

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("sweety_user") || "{}");

  const [selectedDate, setSelectedDate] = useState(getTodayString());
  const [reports, setReports] = useState(null);
  const [editingReading, setEditingReading] = useState(null);
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  const loadReports = useCallback(async (date) => {
    setLoading(true);
    setFetchError("");
    try {
      const res = await api.get(`/reports?date=${date}`);
      setReports(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("sweety_token");
        localStorage.removeItem("sweety_user");
        navigate("/login");
        return;
      }
      setFetchError(err.response?.data?.error || "Failed to load reports.");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadReports(selectedDate);
  }, [selectedDate, loadReports]);

  const handleSaveReading = async (payload, id) => {
    setFormError("");
    try {
      if (id) {
        await api.put(`/readings/${id}`, payload);
      } else {
        await api.post("/readings", payload);
      }
      setEditingReading(null);
      await loadReports(payload.reading_date);
      if (payload.reading_date !== selectedDate) {
        setSelectedDate(payload.reading_date);
      }
      return true;
    } catch (err) {
      setFormError(err.response?.data?.error || "Could not save reading.");
      return false;
    }
  };

  const handleDelete = async (id) => {
    setFormError("");
    try {
      await api.delete(`/readings/${id}`);
      if (editingReading?.id === id) {
        setEditingReading(null);
      }
      await loadReports(selectedDate);
    } catch (err) {
      setFetchError(err.response?.data?.error || "Could not delete reading.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("sweety_token");
    localStorage.removeItem("sweety_user");
    navigate("/login");
  };

  const dailyReadings = reports?.daily?.readings || [];

  return (
    <div className="page-wrapper">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">Sweety</span>
          <span className="brand-sub">Blood Glucose Tracker</span>
        </div>
        <div className="topbar-right">
          <span className="user-pill">{user.name || "User"}</span>
          <button onClick={handleLogout} className="btn-outline btn-sm">
            Log Out
          </button>
        </div>
      </header>

      <main className="container">
        <section className="date-bar">
          <div>
            <h1>Dashboard</h1>
            <p className="subtitle">Log up to 4 readings per day and review your summaries.</p>
          </div>
          <label className="date-picker-label">
            Report Date
            <input
              type="date"
              value={selectedDate}
              max={getTodayString()}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setEditingReading(null);
                setFormError("");
              }}
            />
          </label>
        </section>

        {fetchError && <div className="error-banner">{fetchError}</div>}

        <section className="dashboard-grid">
          <ReadingForm
            selectedDate={selectedDate}
            editingReading={editingReading}
            onSave={handleSaveReading}
            onCancelEdit={() => {
              setEditingReading(null);
              setFormError("");
            }}
            serverError={formError}
          />

          <div className="card">
            <div className="card-header">
              <h2>Readings for {selectedDate}</h2>
              <span className="count-badge">{dailyReadings.length} / 4</span>
            </div>

            {loading ? (
              <p className="muted">Loading readings...</p>
            ) : dailyReadings.length === 0 ? (
              <div className="empty-state">
                <p>No readings for this date yet. Add your first one using the form.</p>
              </div>
            ) : (
              <ul className="readings-list">
                {dailyReadings.map((reading) => (
                  <li key={reading.id} className="reading-item">
                    <div>
                      <span className="reading-slot">{SLOT_LABELS[reading.slot]}</span>
                      <span className="reading-value">
                        {reading.value} <small>mg/dl</small>
                      </span>
                    </div>
                    <div className="reading-actions">
                      <button
                        type="button"
                        className="btn-outline btn-sm"
                        onClick={() => {
                          setEditingReading(reading);
                          setFormError("");
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-primary btn-sm"
                        onClick={() => handleDelete(reading.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="reports-section">
          <h2 className="section-title">Reports</h2>
          {loading ? (
            <p className="muted">Loading reports...</p>
          ) : (
            <div className="reports-grid">
              <ReportCard title="Daily" report={reports?.daily} />
              <ReportCard title="Month-to-date" report={reports?.monthToDate} />
              <ReportCard title="Previous month" report={reports?.previousMonth} />
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;