const User = require('../models/User');
const { store } = require('../config/db');

async function getStats(req, res, next) {
  try {
    const users = await User.findAll();
    const roles = users.reduce((acc, u) => {
      acc[u.role] = (acc[u.role] || 0) + 1;
      return acc;
    }, {});
    res.json({
      totalUsers: users.length,
      roles,
      storeSize: store.size,
      uptime: process.uptime(),
    });
  } catch (err) {
    next(err);
  }
}

async function promoteUser(req, res, next) {
  try {
    const user = await User.updateById(req.params.id, { role: 'admin' });
    res.json(user);
  } catch (err) {
    if (err.message === 'User not found') return res.status(404).json({ error: err.message });
    next(err);
  }
}

module.exports = { getStats, promoteUser };
