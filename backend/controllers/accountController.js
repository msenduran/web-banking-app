const pool = require('../config/db');

const getAccounts = async (req, res) => {
  const [rows] = await pool.query(
    'SELECT * FROM accounts WHERE user_id = ? AND status != "closed"',
    [req.user.id]
  );
  res.json(rows);
};

const createAccount = async (req, res) => {
  const { account_type, currency } = req.body;
  const accountNumber = 'TR' + Date.now() + req.user.id;
  await pool.query(
    'INSERT INTO accounts (user_id, account_number, account_type, currency) VALUES (?, ?, ?, ?)',
    [req.user.id, accountNumber, account_type || 'checking', currency || 'TRY']
  );
  res.status(201).json({ message: 'Hesap oluşturuldu' });
};

const updateAccount = async (req, res) => {
  const { status } = req.body;
  await pool.query(
    'UPDATE accounts SET status = ? WHERE id = ? AND user_id = ?',
    [status, req.params.id, req.user.id]
  );
  res.json({ message: 'Hesap güncellendi' });
};

module.exports = { getAccounts, createAccount, updateAccount };
