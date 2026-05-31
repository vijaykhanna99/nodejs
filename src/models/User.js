const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const { store } = require('../config/db');

const ROUNDS = parseInt(process.env.BCRYPT_ROUNDS, 10) || 10;

class User {
  static async create({ name, email, password, role = 'user' }) {
    const existing = [...store.values()].find(u => u.email === email);
    if (existing) throw new Error('Email already in use');

    const hashed = await bcrypt.hash(password, ROUNDS);
    const user = { id: uuidv4(), name, email, password: hashed, role, createdAt: new Date().toISOString() };
    store.set(user.id, user);
    return User.sanitize(user);
  }

  static async findByEmail(email) {
    return [...store.values()].find(u => u.email === email) || null;
  }

  static async findById(id) {
    return store.get(id) || null;
  }

  static async findAll() {
    return [...store.values()].map(User.sanitize);
  }

  static async updateById(id, updates) {
    const user = store.get(id);
    if (!user) throw new Error('User not found');
    if (updates.password) updates.password = await bcrypt.hash(updates.password, ROUNDS);
    const updated = { ...user, ...updates, updatedAt: new Date().toISOString() };
    store.set(id, updated);
    return User.sanitize(updated);
  }

  static async deleteById(id) {
    if (!store.has(id)) throw new Error('User not found');
    store.delete(id);
  }

  static async verifyPassword(plainText, hashed) {
    return bcrypt.compare(plainText, hashed);
  }

  static sanitize({ password, ...rest }) {
    return rest;
  }
}

module.exports = User;
