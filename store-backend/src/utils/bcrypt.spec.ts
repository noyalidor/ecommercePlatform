import { comparePassword, encodePassword } from './bcrypt';

describe('bcrypt utils', () => {
  it('hashes a raw password and verifies it matches', () => {
    const hash = encodePassword('Secret123!');
    expect(hash).not.toBe('Secret123!');
    expect(comparePassword('Secret123!', hash)).toBe(true);
  });

  it('rejects an incorrect password', () => {
    const hash = encodePassword('Secret123!');
    expect(comparePassword('WrongPassword', hash)).toBe(false);
  });
});
