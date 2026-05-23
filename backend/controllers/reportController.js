const pool = require('../config/db');

// Gelişmiş SQL Sorgusu 1: GROUP BY — Aylık işlem özeti
const getMonthlySummary = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT
       DATE_FORMAT(created_at, '%Y-%m') AS ay,
       SUM(CASE WHEN type = 'deposit' THEN amount ELSE 0 END) AS toplam_yatirma,
       SUM(CASE WHEN type = 'withdraw' THEN amount ELSE 0 END) AS toplam_cekme,
       COUNT(*) AS islem_sayisi
     FROM transactions
     WHERE user_id = ?
     GROUP BY ay
     ORDER BY ay DESC
     LIMIT 12`,
    [req.user.id]
  );
  res.json(rows);
};

// Gelişmiş SQL Sorgusu 2: JOIN + GROUP BY — Tüm kullanıcıların bakiye özeti
const getUserBalances = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT
       u.name,
       u.email,
       COUNT(a.id) AS hesap_sayisi,
       SUM(a.balance) AS toplam_bakiye
     FROM users u
     LEFT JOIN accounts a ON u.id = a.user_id AND a.status = 'active'
     GROUP BY u.id, u.name, u.email
     ORDER BY toplam_bakiye DESC`
  );
  res.json(rows);
};

module.exports = { getMonthlySummary, getUserBalances };
