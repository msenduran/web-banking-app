const pool = require('../config/db');

const getCredits = async (req, res) => {
  const [rows] = await pool.query(
    'SELECT * FROM credits WHERE user_id = ? ORDER BY created_at DESC',
    [req.user.id]
  );
  res.json(rows);
};

const createCredit = async (req, res) => {
  const { account_id, amount, interest_rate, installments, purpose } = req.body;
  const monthly = (amount * (1 + interest_rate / 100)) / installments;
  const startDate = new Date();
  const endDate = new Date();
  endDate.setMonth(endDate.getMonth() + installments);

  await pool.query(
    `INSERT INTO credits (user_id, account_id, amount, interest_rate, installments, monthly_payment, purpose, start_date, end_date)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [req.user.id, account_id, amount, interest_rate, installments, monthly.toFixed(2), purpose,
      startDate.toISOString().slice(0, 10), endDate.toISOString().slice(0, 10)]
  );
  res.status(201).json({ message: 'Kredi başvurusu alındı' });
};

const updateCredit = async (req, res) => {
  const { status, paid_installments } = req.body;
  await pool.query(
    'UPDATE credits SET status = ?, paid_installments = ? WHERE id = ? AND user_id = ?',
    [status, paid_installments, req.params.id, req.user.id]
  );
  res.json({ message: 'Kredi güncellendi' });
};

const deleteCredit = async (req, res) => {
  await pool.query(
    'UPDATE credits SET status = "cancelled" WHERE id = ? AND user_id = ? AND status = "pending"',
    [req.params.id, req.user.id]
  );
  res.json({ message: 'Kredi iptal edildi' });
};

module.exports = { getCredits, createCredit, updateCredit, deleteCredit };
