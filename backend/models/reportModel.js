const pool = require("../config/db");

async function getStatsForRange(userId, startDate, endDate) {
	const result = await pool.query(
		`SELECT
			COUNT(*)::int AS count,
			MIN(value)::int AS min,
			MAX(value)::int AS max,
			ROUND(AVG(value)::numeric, 1)::float AS average
		FROM readings
		WHERE user_id = $1
			AND reading_date >= $2
			AND reading_date <= $3`,
		[userId, startDate, endDate]
	);
	return result.rows[0];
}

async function getDailyReadings(userId, date) {
	const result = await pool.query(
		`SELECT id, TO_CHAR(reading_date, 'YYYY-MM-DD') AS reading_date, slot, value
		FROM readings
		WHERE user_id = $1 AND reading_date = $2
		ORDER BY CASE slot
			WHEN 'morning_fasting' THEN 1
			WHEN 'after_breakfast' THEN 2
			WHEN 'after_lunch' THEN 3
			WHEN 'after_dinner' THEN 4
		END`,
		[userId, date]
	);
	return result.rows;
}

async function getReadingsForRange(userId, startDate, endDate) {
	const result = await pool.query(
		`SELECT id, TO_CHAR(reading_date, 'YYYY-MM-DD') AS reading_date, slot, value
		FROM readings
		WHERE user_id = $1
			AND reading_date >= $2
			AND reading_date <= $3
		ORDER BY reading_date ASC, CASE slot
			WHEN 'morning_fasting' THEN 1
			WHEN 'after_breakfast' THEN 2
			WHEN 'after_lunch' THEN 3
			WHEN 'after_dinner' THEN 4
		END`,
		[userId, startDate, endDate]
	);
	return result.rows;
}

module.exports = {
	getStatsForRange,
	getDailyReadings,
	getReadingsForRange,
};