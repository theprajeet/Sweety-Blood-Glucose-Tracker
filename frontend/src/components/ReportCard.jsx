function formatDisplayRange(startDate, endDate) {
  const fmt = (str) => {
    const [y, m, d] = str.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };
  return startDate === endDate ? fmt(startDate) : `${fmt(startDate)} – ${fmt(endDate)}`;
}

function ReportCard({ title, report }) {
  if (!report) return null;

  return (
    <div className="card report-card">
      <div className="report-card-header">
        <h3>{title}</h3>
        <span className="report-range">
          {formatDisplayRange(report.startDate, report.endDate)}
        </span>
      </div>

      {!report.hasReadings ? (
        <div className="empty-state">
          <p>No readings recorded for this period yet.</p>
        </div>
      ) : (
        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-label">Average</span>
            <span className="stat-value">
              {report.average.toFixed(1)} <small>mg/dl</small>
            </span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Highest</span>
            <span className="stat-value">
              {report.max} <small>mg/dl</small>
            </span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Lowest</span>
            <span className="stat-value">
              {report.min} <small>mg/dl</small>
            </span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Readings</span>
            <span className="stat-value">{report.count}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReportCard;