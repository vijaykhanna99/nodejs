const User = require('../src/models/User');
const { store } = require('../src/config/db');

beforeEach(() => store.clear());

describe('User.create', () => {
  it('creates a user and returns sanitized data', async () => {
    const user = await User.create({ name: 'Alice', email: 'alice@example.com', password: 'secret123' });
    expect(user.id).toBeDefined();
    expect(user.password).toBeUndefined();
    expect(user.email).toBe('alice@example.com');
  });

  it('throws when email already exists', async () => {
    await User.create({ name: 'Alice', email: 'alice@example.com', password: 'secret123' });
    await expect(
      User.create({ name: 'Alice2', email: 'alice@example.com', password: 'secret456' })
    ).rejects.toThrow('Email already in use');
  });
});

describe('User.findByEmail', () => {
  it('returns user for known email', async () => {
    await User.create({ name: 'Bob', email: 'bob@example.com', password: 'password1' });
    const found = await User.findByEmail('bob@example.com');
    expect(found).not.toBeNull();
    expect(found.name).toBe('Bob');
  });

  it('returns null for unknown email', async () => {
    const found = await User.findByEmail('nobody@example.com');
    expect(found).toBeNull();
  });
});

describe('User.verifyPassword', () => {
  it('returns true for correct password', async () => {
    await User.create({ name: 'Carol', email: 'carol@example.com', password: 'mypassword' });
    const user = await User.findByEmail('carol@example.com');
    const valid = await User.verifyPassword('mypassword', user.password);
    expect(valid).toBe(true);
  });

  it('returns false for wrong password', async () => {
    await User.create({ name: 'Dave', email: 'dave@example.com', password: 'correct' });
    const user = await User.findByEmail('dave@example.com');
    const valid = await User.verifyPassword('wrong', user.password);
    expect(valid).toBe(false);
  });
});
