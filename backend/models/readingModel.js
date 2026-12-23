const pool = require("../config/db");

const getReadingsByUserAndDate = async (userId, date) => {
  const params = [userId];
  let query = `
    SELECT id, user_id, TO_CHAR(reading_date, 'YYYY-MM-DD') AS reading_date,
           slot, value, created_at, updated_at
    FROM readings
    WHERE user_id = $1
  `;
  if (date) {
    params.push(date);
    query += ` AND reading_date = $2`;
  }
  query += ` ORDER BY reading_date DESC, id ASC`;
  const result = await pool.query(query, params);
  return result.rows;
};

const getReadingById = async (id, userId) => {
  const result = await pool.query(
    `SELECT id, user_id, TO_CHAR(reading_date, 'YYYY-MM-DD') AS reading_date,
            slot, value, created_at, updated_at
     FROM readings
     WHERE id = $1 AND user_id = $2`,
    [id, userId]
  );
  return result.rows[0] || null;
};

const countByUserAndDate = async (userId, readingDate) => {
  const result = await pool.query(
    `SELECT COUNT(*)::int AS count FROM readings WHERE user_id = $1 AND reading_date = $2`,
    [userId, readingDate]
  );
  return result.rows[0].count;
};

const findByUserDateAndSlot = async (userId, readingDate, slot) => {
  const result = await pool.query(
    `SELECT id FROM readings WHERE user_id = $1 AND reading_date = $2 AND slot = $3`,
    [userId, readingDate, slot]
  );
  return result.rows[0] || null;
};

const createReading = async (userId, readingDate, slot, value) => {
  const result = await pool.query(
    `INSERT INTO readings (user_id, reading_date, slot, value)
     VALUES ($1, $2, $3, $4)
     RETURNING id, user_id, TO_CHAR(reading_date, 'YYYY-MM-DD') AS reading_date,
               slot, value, created_at, updated_at`,
    [userId, readingDate, slot, value]
  );
  return result.rows[0];
};

const updateReading = async (id, userId, readingDate, slot, value) => {
  const result = await pool.query(
    `UPDATE readings
     SET reading_date = $1, slot = $2, value = $3, updated_at = CURRENT_TIMESTAMP
     WHERE id = $4 AND user_id = $5
     RETURNING id, user_id, TO_CHAR(reading_date, 'YYYY-MM-DD') AS reading_date,
               slot, value, created_at, updated_at`,
    [readingDate, slot, value, id, userId]
  );
  return result.rows[0] || null;
};

const deleteReading = async (id, userId) => {
  const result = await pool.query(
    `DELETE FROM readings WHERE id = $1 AND user_id = $2 RETURNING id`,
    [id, userId]
  );
  return result.rows[0] || null;
};

module.exports = {
  getReadingsByUserAndDate,
  getReadingById,
  countByUserAndDate,
  findByUserDateAndSlot,
  createReading,
  updateReading,
  deleteReading,
};