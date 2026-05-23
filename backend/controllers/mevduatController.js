const pool = require('../config/db');

const getMevduat = async (req, res) => {
  const [rows] = await pool.query(
    'SELECT * FROM mevduat WHERE user_id = ? ORDER BY created_at DESC',
    [req.user.id]
  );
  res.json(rows);
};

const createMevduat = async (req, res) => {
  const { account_id, amount, interest_rate, duration_days } = req.body;
  const [[account]] = await pool.query(
    'SELECT balance FROM accounts WHERE id = ? AND user_id = ?',
    [account_id, req.user.id]
  );
  if (!account || account.balance < amount)
    return res.status(400).json({ message: 'Yetersiz bakiye' });

  const maturityDate = new Date();
  maturityDate.setDate(maturityDate.getDate() + duration_days);
  const earned = (amount * (interest_rate / 100) * duration_days) / 365;

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query('UPDATE accounts SET balance = balance - ? WHERE id = ?', [amount, account_id]);
    await conn.query(
      `INSERT INTO mevduat (user_id, account_id, amount, interest_rate, duration_days, maturity_date, earned_interest)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, account_id, amount, interest_rate, duration_days,
        maturityDate.toISOString().slice(0, 10), earned.toFixed(2)]
    );
    await conn.commit();
    res.status(201).json({ message: 'Mevduat açıldı' });
  } catch (e) {
    await conn.rollback();
    res.status(500).json({ message: 'İşlem başarısız' });
  } finally {
    conn.release();
  }
};

const updateMevduat = async (req, res) => {
  const { status } = req.body;
  res.json({ message: 'Mevduat güncellendi' });
};

const deleteMevduat = async (req, res) => {
  const [[m]] = await pool.query(
    'SELECT * FROM mevduat WHERE id = ? AND user_id = ? AND status = "active"',
    [req.params.id, req.user.id]
  );
  if (!m) return res.status(404).json({ message: 'Mevduat bulunamadı' });

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query('UPDATE accounts SET balance = balance + ? WHERE id = ?', [m.amount, m.account_id]);
    await conn.query('UPDATE mevduat SET status = "cancelled" WHERE id = ?', [m.id]);
    await conn.commit();
    res.json({ message: 'Mevduat iptal edildi, tutar hesabınıza iade edildi' });
  } catch (e) {
    await conn.rollback();
    res.status(500).json({ message: 'İşlem başarısız' });
  } finally {
    conn.release();
  }
};

module.exports = { getMevduat, createMevduat, updateMevduat, deleteMevduat };
