const path = require('node:path');
const { databasePath } = require('./database-path');

function storageDirectory(name) {
  if (!process.env.APP_DB_PATH) return path.join(__dirname, 'data', name);
  const dbFile = path.resolve(databasePath());
  const dbStem = path.basename(dbFile, path.extname(dbFile));
  return path.join(path.dirname(dbFile), `${dbStem}.files`, name);
}

module.exports = { storageDirectory };
