const { spawn, spawnSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const port = 5300 + Math.floor(Math.random() * 1000);
const db = path.join(__dirname, '..', '.tmp', `workflow-e2e-${process.pid}.sqlite`);
fs.mkdirSync(path.dirname(db), { recursive: true });
const child = spawn(process.execPath, ['server.js'], {
  cwd: path.join(__dirname, '..'),
  env: { ...process.env, APP_DB_PATH: db, PORT: String(port) },
});
child.stderr.on('data', chunk => process.stderr.write(chunk));
const base = `http://127.0.0.1:${port}`;
let stopped = false;
const stop = () => { if (!stopped) { stopped = true; child.kill(); } };
process.on('exit', stop);
process.on('SIGINT', () => { stop(); process.exit(130); });
(async () => {
  let ready = false;
  for (let i = 0; i < 80; i++) {
    if (child.exitCode !== null) throw Error('Isolated server exited before health check.');
    try { const response = await fetch(`${base}/healthz`); if (response.ok) { ready = true; break; } } catch {}
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  if (!ready) throw Error('Isolated workflow server did not become ready.');
  if (process.env.FILE_FLOW_ONLY === '1') {
    const fileFlow = spawnSync(process.execPath, [path.join(__dirname, 'attachment_flow_check.cjs')], { cwd: path.join(__dirname, '..'), env: { ...process.env, WORKFLOW_BASE_URL: base, TEST_DB_PATH: db }, encoding: 'utf8' });
    process.stdout.write(fileFlow.stdout || '');
    if (fileFlow.status !== 0) { process.stderr.write(fileFlow.stderr || ''); throw Error('attachment_flow_check.cjs failed'); }
    stop();
    return;
  }
  if (process.env.ACCOUNTANT_ONLY === '1') {
    const accountant = spawnSync(process.execPath, [path.join(__dirname, 'accountant_core_check.cjs')], { cwd: path.join(__dirname, '..'), env: { ...process.env, WORKFLOW_BASE_URL: base, TEST_DB_PATH: db }, encoding: 'utf8' });
    process.stdout.write(accountant.stdout || '');
    if (accountant.status !== 0) { process.stderr.write(accountant.stderr || ''); throw Error('accountant_core_check.cjs failed'); }
    stop();
    return;
  }
  if (process.env.UI_CRAWL_ONLY === '1') {
    const crawl = spawnSync(process.execPath, [path.join(__dirname, 'ui_crawl.cjs')], { cwd: path.join(__dirname, '..'), env: { ...process.env, WORKFLOW_BASE_URL: base }, encoding: 'utf8', timeout: 600000 });
    process.stdout.write(crawl.stdout || '');
    if (crawl.status !== 0) { process.stderr.write(crawl.stderr || ''); throw Error('ui_crawl.cjs failed'); }
    stop();
    return;
  }
  if (process.env.COMBO_COMPONENT_ONLY === '1') {
    const combo = spawnSync(process.execPath, [path.join(__dirname, 'shared_controls_browser_check.cjs')], { cwd: path.join(__dirname, '..'), env: { ...process.env, WORKFLOW_BASE_URL: base }, encoding: 'utf8', timeout: 120000 });
    process.stdout.write(combo.stdout || '');
    if (combo.status !== 0) { process.stderr.write(combo.stderr || ''); throw Error('shared_controls_browser_check.cjs failed'); }
    stop();
    return;
  }
  if (process.env.UI_INTERACTION_ONLY === '1') {
    const interactionOnly = spawnSync(process.execPath, [path.join(__dirname, 'ui_interaction_audit.cjs')], { cwd: path.join(__dirname, '..'), env: { ...process.env, WORKFLOW_BASE_URL: base }, encoding: 'utf8', timeout: 600000 });
    process.stdout.write(interactionOnly.stdout || '');
    if (interactionOnly.status !== 0) { process.stderr.write(interactionOnly.stderr || ''); throw Error('ui_interaction_audit.cjs failed'); }
    console.log(`UI_INTERACTION_AUDIT passed; isolated DB=${db}`);
    stop();
    return;
  }
  const files = [
    'quote_lifecycle_check.cjs', 'quote_expiry_check.cjs', 's1_quote_to_paid_check.cjs',
    's2_quote_declined_expired_check.cjs', 's3_low_stock_so_purchase_check.cjs',
    's4_invoice_overdue_reminders_check.cjs', 's5_billable_expense_check.cjs',
    's6_po_receive_bill_pay_check.cjs','s7_direct_bill_payment_modes_check.cjs','s8_vendor_credit_return_apply_refund_check.cjs','s9_credit_note_return_gst_check.cjs','s10_posted_void_reversal_check.cjs','s11_packages_shipments_check.cjs','s12_single_stock_out_check.cjs','s13_delivery_challan_returns_check.cjs','s14_recurring_invoice_catchup_check.cjs','s15_credit_note_reconcile_check.cjs','duplicate_records_check.cjs','randomized_50_reconciliation_check.cjs','invoice_payment_check.cjs', 'purchase_order_status_check.cjs',
    'attachment_flow_check.cjs', 'pdf_output_smoke_check.cjs', 'accountant_core_check.cjs',
  ];
  for (const file of files) {
    const result = spawnSync(process.execPath, [path.join(__dirname, file)], {
      cwd: path.join(__dirname, '..'),
      env: { ...process.env, WORKFLOW_BASE_URL: base, TEST_DB_PATH: db },
      encoding: 'utf8',
    });
    process.stdout.write(result.stdout || '');
    if (result.status !== 0) {
      process.stderr.write(result.stderr || '');
      throw Error(`${file} failed with exit ${result.status}`);
    }
  }
  const ui = spawnSync(process.execPath, [path.join(__dirname, 'ui_smoke_check.cjs')], { cwd: path.join(__dirname, '..'), env: { ...process.env, WORKFLOW_BASE_URL: base }, encoding: 'utf8' });
  process.stdout.write(ui.stdout || '');
  if (ui.status !== 0) { process.stderr.write(ui.stderr || ''); throw Error('ui_smoke_check.cjs failed'); }
  const crawl = spawnSync(process.execPath, [path.join(__dirname, 'ui_crawl.cjs')], { cwd: path.join(__dirname, '..'), env: { ...process.env, WORKFLOW_BASE_URL: base }, encoding: 'utf8' });
  process.stdout.write(crawl.stdout || '');
  if (crawl.status !== 0) { process.stderr.write(crawl.stderr || ''); throw Error('ui_crawl.cjs failed'); }
  const interaction = spawnSync(process.execPath, [path.join(__dirname, 'ui_interaction_audit.cjs')], { cwd: path.join(__dirname, '..'), env: { ...process.env, WORKFLOW_BASE_URL: base }, encoding: 'utf8', timeout: 600000 });
  process.stdout.write(interaction.stdout || '');
  if (interaction.status !== 0) { process.stderr.write(interaction.stderr || ''); throw Error('ui_interaction_audit.cjs failed'); }
  console.log(`WORKFLOW_TESTS ${files.length + 3}/${files.length + 3} passed; isolated DB=${db}`);
  stop();
})().catch(error => { console.error(error); stop(); process.exitCode = 1; });
