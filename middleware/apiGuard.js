const { protect } = require('./authMiddleware');

// পাবলিক সাইটের যে রিকোয়েস্টগুলো লগইন ছাড়া চলবে। বাকি সব /api রুট admin token চায়।
const PUBLIC_POST = ['/api/appointments', '/api/reviews', '/api/contact', '/api/auth/login'];
const PUBLIC_GET = ['/api/blogs', '/api/reviews', '/api/site-content', '/api/service-sessions/public'];

const apiGuard = (req, res, next) => {
  if (req.method === 'OPTIONS') return next();
  const path = req.originalUrl.split('?')[0].replace(/\/+$/, '');
  if (req.method === 'POST' && PUBLIC_POST.includes(path)) return next();
  if (req.method === 'GET' && PUBLIC_GET.some((p) => path === p || path.startsWith(p + '/'))) return next();
  return protect(req, res, next);
};

module.exports = apiGuard;
