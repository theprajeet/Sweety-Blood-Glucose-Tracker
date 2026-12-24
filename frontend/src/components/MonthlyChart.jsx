import {
	ResponsiveContainer,
	LineChart,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
} from "recharts";

const SLOT_LABELS = {
	morning_fasting: "Morning (fasting)",
	after_breakfast: "After breakfast",
	after_lunch: "After lunch",
	after_dinner: "After dinner",
};

function formatShortDate(str) {
	const [y, m, d] = str.split("-").map(Number);
	return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
		day: "numeric",
		month: "short",
	});
}

function CustomTooltip({ active, payload }) {
	if (!active || !payload?.length) return null;
	const item = payload[0].payload;

	return (
		<div className="chart-tooltip">
			<span className="chart-tooltip-date">
				{formatShortDate(item.reading_date)} · {SLOT_LABELS[item.slot]}
			</span>
			<span className="chart-tooltip-value">
				{item.value} <small>mg/dl</small>
			</span>
		</div>
	);
}

function MonthlyChart({ readings }) {
	const chartData = (readings || []).map((r) => ({
		...r,
		label: formatShortDate(r.reading_date),
	}));

	return (
		<div className="card chart-card">
			<div className="card-header">
				<h2>Monthly Trend</h2>
				<span className="count-badge">{chartData.length} readings</span>
			</div>

			{chartData.length === 0 ? (
				<div className="empty-state">
					<p>No readings recorded for this month yet.</p>
				</div>
			) : (
				<div className="chart-box">
					<ResponsiveContainer width="100%" height={280}>
						<LineChart data={chartData} margin={{ top: 12, right: 16, left: -12, bottom: 4 }}>
							<CartesianGrid stroke="#e5e5e5" strokeDasharray="3 3" />
							<XAxis
								dataKey="label"
								tick={{ fill: "#525252", fontSize: 12 }}
								axisLine={{ stroke: "#d4d4d4" }}
								tickLine={false}
								minTickGap={24}
							/>
							<YAxis
								domain={["auto", "auto"]}
								tick={{ fill: "#525252", fontSize: 12 }}
								axisLine={{ stroke: "#d4d4d4" }}
								tickLine={false}
							/>
							<Tooltip content={<CustomTooltip />} />
							<Line
								type="monotone"
								dataKey="value"
								stroke="#000000"
								strokeWidth={2.5}
								dot={{ r: 3, fill: "#000000", strokeWidth: 0 }}
								activeDot={{ r: 5, fill: "#000000", stroke: "#ffffff", strokeWidth: 2 }}
							/>
						</LineChart>
					</ResponsiveContainer>
				</div>
			)}
		</div>
	);
}

export default MonthlyChart;