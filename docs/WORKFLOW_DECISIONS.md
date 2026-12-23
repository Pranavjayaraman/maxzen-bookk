# Workflow Decisions

- **Database isolation:** API modules use `APP_DB_PATH` when set; without it they continue using the existing local `data/items.sqlite`. Automated tests must set this variable to a fresh test-only path before requiring `server.js` or any API module.
- **Safety:** do not run test seeds or destructive lifecycle tests without `APP_DB_PATH` set to a test-only file.
- Further behavior decisions will be recorded here as each lifecycle is implemented and compared with current code.
