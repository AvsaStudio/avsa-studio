export function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_TOKEN;
  const supplied = req.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!expected) return res.status(503).json({ error: 'Admin access is not configured.' });
  if (supplied !== expected) return res.status(401).json({ error: 'Admin authorization required.' });
  next();
}
