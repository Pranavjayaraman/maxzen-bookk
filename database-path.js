const path = require('path');

// Set APP_DB_PATH to isolate automated workflow runs from the real local data.
function databasePath() {
  return process.env.APP_DB_PATH
    ? path.resolve(process.env.APP_DB_PATH)
    : path.join(__dirname, 'data', 'items.sqlite');
}

module.exports = { databasePath };
