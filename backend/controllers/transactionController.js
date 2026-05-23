const pool = require('../config/db');

const getTransactions = async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const offset = (page - 1) * limit;
  const [rows] = await pool.query(
    `SELECT t.*, a.account_number FROM transactions t
     JOIN accounts a ON t.account_id = a.id
     WHERE t.user_id = ? ORDER BY t.created_at DESC LIMIT ? OFFSET ?`,
    [req.user.id, Number(limit), Number(offset)]
  );
  res.json(rows);
};

const deposit = async (req, res) => {
  const { account_id, amount, description } = req.body;
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query('UPDATE accounts SET balance = balance + ? WHERE id = ? AND user_id = ?',
      [amount, account_id, req.user.id]);
    await conn.query(
      'INSERT INTO transactions (user_id, account_id, type, amount, description) VALUES (?, ?, "deposit", ?, ?)',
      [req.user.id, account_id, amount, description]
    );
    await conn.commit();
    res.json({ message: 'Para yatırma başarılı' });
  } catch (e) {
    await conn.rollback();
    res.status(500).json({ message: 'İşlem başarısız' });
  } finally {
    conn.release();
  }
};

const withdraw = async (req, res) => {
  const { account_id, amount, description } = req.body;
  const [[account]] = await pool.query(
    'SELECT balance FROM accounts WHERE id = ? AND user_id = ?',
    [account_id, req.user.id]
  );
  if (!account || account.balance < amount)
    return res.status(400).json({ message: 'Yetersiz bakiye' });

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query('UPDATE accounts SET balance = balance - ? WHERE id = ?', [amount, account_id]);
    await conn.query(
      'INSERT INTO transactions (user_id, account_id, type, amount, description) VALUES (?, ?, "withdraw", ?, ?)',
      [req.user.id, account_id, amount, description]
    );
    await conn.commit();
    res.json({ message: 'Para çekme başarılı' });
  } catch (e) {
    await conn.rollback();
    res.status(500).json({ message: 'İşlem başarısız' });
  } finally {
    conn.release();
  }
};

const transfer = async (req, res) => {
  const { from_account_id, target_account_number, amount, description } = req.body;
  const [[src]] = await pool.query(
    'SELECT balance FROM accounts WHERE id = ? AND user_id = ?',
    [from_account_id, req.user.id]
  );
  if (!src || src.balance < amount)
    return res.status(400).json({ message: 'Yetersiz bakiye' });

  const [[target]] = await pool.query(
    'SELECT id, user_id FROM accounts WHERE account_number = ?',
    [target_account_number]
  );
  if (!target) return res.status(404).json({ message: 'Hedef hesap bulunamadı' });

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query('UPDATE accounts SET balance = balance - ? WHERE id = ?', [amount, from_account_id]);
    await conn.query('UPDATE accounts SET balance = balance + ? WHERE id = ?', [amount, target.id]);
    await conn.query(
      'INSERT INTO transactions (user_id, account_id, target_account_id, type, amount, description) VALUES (?, ?, ?, "transfer_out", ?, ?)',
      [req.user.id, from_account_id, target.id, amount, description]
    );
    await conn.query(
      'INSERT INTO transactions (user_id, account_id, target_account_id, type, amount, description) VALUES (?, ?, ?, "transfer_in", ?, ?)',
      [target.user_id, target.id, from_account_id, amount, description]
    );
    await conn.commit();
    res.json({ message: 'Transfer başarılı' });
  } catch (e) {
    await conn.rollback();
    res.status(500).json({ message: 'Transfer başarısız' });
  } finally {
    conn.release();
  }
};

module.exports = { getTransactions, deposit, withdraw, transfer };
