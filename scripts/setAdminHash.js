const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const pw = process.argv[2];
if (!pw || pw.length < 10) {
  console.error("Usage: node scripts/setAdminHash.js 'YourStrongPassword' (min 10 chars)");
  process.exit(1);
}

const envPath = path.join(__dirname, '..', '.env');

bcrypt.hash(pw, 12).then((hash) => {
  let env = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : '';
  env = env.split(/\r?\n/).filter((l) => !l.startsWith('ADMIN_PASSWORD_HASH=')).join('\n');
  if (env && !env.endsWith('\n')) env += '\n';
  env += "ADMIN_PASSWORD_HASH='" + hash + "'\n";
  fs.writeFileSync(envPath, env);
  console.log('Done: ADMIN_PASSWORD_HASH saved to .env');
});
