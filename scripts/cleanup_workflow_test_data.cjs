const fs = require('node:fs');
const path = require('node:path');

const workspace = path.resolve(__dirname, '..');
const tmpDir = path.join(workspace, '.tmp');
function removeDbFiles(target) {
  const stem = path.basename(target, path.extname(target));
  const relatedDirectory = path.join(tmpDir, `${stem}.files`);
  const relativeDirectory = path.relative(tmpDir, relatedDirectory);
  if (relativeDirectory.startsWith('..') || path.isAbsolute(relativeDirectory)) throw Error('Refusing cleanup outside .tmp.');
  for (const file of [target, `${target}-wal`, `${target}-shm`]) if (fs.existsSync(file)) fs.unlinkSync(file);
  if (fs.existsSync(relatedDirectory)) fs.rmSync(relatedDirectory, { recursive: true, force: true });
}
const requested = process.argv[2];
if (!requested) {
  console.error('Usage: node scripts/cleanup_workflow_test_data.cjs <absolute-test-db-path> | --all');
  process.exit(2);
}
if (requested === '--all') {
  const testDbNames = fs.readdirSync(tmpDir).filter(name => /^workflow-e2e-\d+\.sqlite$/.test(name));
  for (const name of testDbNames) removeDbFiles(path.join(tmpDir, name));
  console.log(`Removed ${testDbNames.length} isolated workflow test database(s) from .tmp.`);
  process.exit(0);
}
const target = path.resolve(requested);
const relative = path.relative(tmpDir, target);
const basename = path.basename(target);
if (relative.startsWith('..') || path.isAbsolute(relative) || !/^workflow-e2e-\d+\.sqlite$/.test(basename)) {
  console.error('Refusing cleanup: target must be a .tmp/workflow-e2e-<pid>.sqlite test database.');
  process.exit(2);
}
removeDbFiles(target);
console.log(`Removed isolated workflow test database files for ${basename}.`);
