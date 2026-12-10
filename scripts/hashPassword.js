const bcrypt = require('bcryptjs');

const pw = process.argv[2];
if (!pw || pw.length < 10) {
  console.error("Usage: node scripts/hashPassword.js 'YourStrongPassword'  (min 10 chars)");
  process.exit(1);
}

bcrypt.hash(pw, 12).then((hash) => {
  console.log("\nPut this line in your .env file:\n");
  console.log("ADMIN_PASSWORD_HASH='" + hash + "'\n");
});
