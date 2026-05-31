const User = require('../models/User');

async function getAll(req, res, next) {
  try {
    const users = await User.findAll();
    res.json({ count: users.length, users });
  } catch (err) {
    next(err);
  }
}

async function getOne(req, res, next) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(User.sanitize(user));
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    if (req.user.id !== req.params.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Cannot update another user\'s profile' });
    }
    const user = await User.updateById(req.params.id, req.body);
    res.json(user);
  } catch (err) {
    if (err.message === 'User not found') return res.status(404).json({ error: err.message });
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    if (req.user.id !== req.params.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Cannot delete another user\'s account' });
    }
    await User.deleteById(req.params.id);
    res.status(204).end();
  } catch (err) {
    if (err.message === 'User not found') return res.status(404).json({ error: err.message });
    next(err);
  }
}

module.exports = { getAll, getOne, update, remove };
