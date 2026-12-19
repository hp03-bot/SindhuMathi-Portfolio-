import { hashPassword } from './security.mjs';

const password = process.argv[2];
if (!password || password.length < 10) {
  console.error('Usage: node server/hash-password.mjs "<strong-password-min-10-chars>"');
  process.exit(1);
}

console.log(hashPassword(password));
