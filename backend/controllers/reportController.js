const ReportModel = require("../models/reportModel");

function formatDate(year, monthIndex, day) {
	return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function getDateRanges(dateStr) {
	const [year, month] = dateStr.split("-").map(Number);
	const monthIndex = month - 1;

	const mtdStart = formatDate(year, monthIndex, 1);

	// day 0 gives the last day of the previous month
	const prevMonthDate = new Date(year, monthIndex, 0);
	const prevYear = prevMonthDate.getFullYear();
	const prevMonthIndex = prevMonthDate.getMonth();
	const prevMonthLastDay = prevMonthDate.getDate();

	return {
		daily: { start: dateStr, end: dateStr },
		monthToDate: { start: mtdStart, end: dateStr },
		previousMonth: {
			start: formatDate(prevYear, prevMonthIndex, 1),
			end: formatDate(prevYear, prevMonthIndex, prevMonthLastDay),
		},
	};
}

function formatReport(stats, range) {
	return {
		startDate: range.start,
		endDate: range.end,
		count: stats.count,
		min: stats.count > 0 ? stats.min : null,
		max: stats.count > 0 ? stats.max : null,
		average: stats.count > 0 ? stats.average : null,
		hasReadings: stats.count > 0,
	};
}

async function getReports(req, res) {
	try {
		const userId = req.user.id;
		const dateStr = req.query.date;

		if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
			return res.status(400).json({ error: "Please provide a valid date (YYYY-MM-DD)." });
		}

		const ranges = getDateRanges(dateStr);

		const [dailyStats, dailyReadings, mtdStats, mtdReadings, prevMonthStats] = await Promise.all([
			ReportModel.getStatsForRange(userId, ranges.daily.start, ranges.daily.end),
			ReportModel.getDailyReadings(userId, dateStr),
			ReportModel.getStatsForRange(userId, ranges.monthToDate.start, ranges.monthToDate.end),
			ReportModel.getReadingsForRange(userId, ranges.monthToDate.start, ranges.monthToDate.end),
			ReportModel.getStatsForRange(userId, ranges.previousMonth.start, ranges.previousMonth.end),
		]);

		res.json({
			selectedDate: dateStr,
			daily: {
				...formatReport(dailyStats, ranges.daily),
				readings: dailyReadings,
			},
			monthToDate: {
				...formatReport(mtdStats, ranges.monthToDate),
				readings: mtdReadings,
			},
			previousMonth: formatReport(prevMonthStats, ranges.previousMonth),
		});
	} catch (err) {
		console.error("Get reports error:", err.message);
		res.status(500).json({ error: "Server error while generating reports." });
	}
}

module.exports = { getReports };