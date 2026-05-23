const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const register = async (req, res) => {
  const { name, email, password, phone, address } = req.body;
  const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length) return res.status(400).json({ message: 'Bu email zaten kayıtlı' });

  const hashed = await bcrypt.hash(password, 10);
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password, phone, address) VALUES (?, ?, ?, ?, ?)',
    [name, email, hashed, phone, address]
  );

  // Yeni kullanıcıya otomatik vadesiz hesap aç
  const accountNumber = 'TR' + Date.now() + result.insertId;
  await pool.query(
    'INSERT INTO accounts (user_id, account_number) VALUES (?, ?)',
    [result.insertId, accountNumber]
  );

  res.status(201).json({ message: 'Kayıt başarılı' });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  if (!rows.length) return res.status(400).json({ message: 'Email veya parola hatalı' });

  const user = rows[0];
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: 'Email veya parola hatalı' });

  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
};

const getMe = async (req, res) => {
  const [rows] = await pool.query(
    'SELECT id, name, email, phone, address, created_at FROM users WHERE id = ?',
    [req.user.id]
  );
  res.json(rows[0]);
};

module.exports = { register, login, getMe };
