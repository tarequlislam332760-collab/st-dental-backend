const bcrypt = require('bcryptjs');
const pw = process.argv[2];
const hash = bcrypt.hashSync(pw, 10);
console.log('HASH:', hash);
console.log('Verify:', bcrypt.compareSync(pw, hash));
