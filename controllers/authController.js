const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminHash = process.env.ADMIN_PASSWORD_HASH;
  const secret = process.env.JWT_SECRET;

  if (!adminEmail || !adminHash || !secret) {
    console.error('Auth env missing: ADMIN_EMAIL / ADMIN_PASSWORD_HASH / JWT_SECRET');
    return res.status(500).json({ success: false, message: 'Server auth is not configured', present: { ADMIN_EMAIL: Boolean(adminEmail), ADMIN_PASSWORD_HASH: Boolean(adminHash), JWT_SECRET: Boolean(secret) } });
  }
  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }

  let passOk = false;
  try {
    passOk = await bcrypt.compare(password, adminHash);
  } catch (e) {
    console.error('bcrypt compare failed:', e.message);
  }
  const emailOk = email.trim().toLowerCase() === adminEmail.trim().toLowerCase();

  if (!emailOk || !passOk) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }
  const token = jwt.sign({ role: 'admin', email: adminEmail }, secret, { expiresIn: '8h' });
  return res.json({ success: true, token });
};
