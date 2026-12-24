// Password hashing with bcryptjs (pure JS, works on Vercel without native builds).
import bcrypt from 'bcryptjs';

const ROUNDS = 10;
export const MIN_PASSWORD_LENGTH = 6;

export const hashPassword = (plain) => bcrypt.hashSync(String(plain), ROUNDS);
export const checkPassword = (plain, hash) => !!hash && bcrypt.compareSync(String(plain), hash);

/** Returns an error message for a weak password, or null. */
export const passwordProblem = (plain) =>
  !plain || String(plain).length < MIN_PASSWORD_LENGTH
    ? 'رمز عبور باید حداقل ۶ کاراکتر باشد.'
    : null;
