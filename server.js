const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { handleItemsApi } = require('./items-api');
const { handleCustomersApi } = require('./customers-api');
const { handleQuotesApi } = require('./quotes-api');
const { handleSalesOrdersApi } = require('./sales-orders-api');
const { handleInvoicesApi } = require('./invoices-api');
const { handleRecurringInvoicesApi, runDueRecurringInvoices } = require('./recurring-invoices-api');
const { handlePdfTemplatesApi } = require('./pdf-templates-api');
const { handleRetainerInvoicesApi } = require('./retainer-invoices-api');
const { handleDeliveryChallansApi } = require('./delivery-challans-api');
const { handlePurchasesApi } = require('./purchases-api');
const { handleCreditNotesApi } = require('./credit-notes-api');
const { handleBankingApi } = require('./banking-api');
const { handleInventoryPackagesApi } = require('./inventory-packages-api');
const { handleInventoryShipmentsApi } = require('./inventory-shipments-api');

const root = path.join(__dirname, 'public');
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  if (req.url === '/healthz') { res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }); return res.end('ok'); }
  if (process.env.NODE_ENV === 'production') {
    const expectedUser = process.env.APP_USERNAME;
    const expectedPassword = process.env.APP_PASSWORD;
    if (!expectedUser || !expectedPassword) { res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Application access credentials are not configured.'); }
    const header = req.headers.authorization || '';
    let credentials = '';
    try { if (header.startsWith('Basic ')) credentials = Buffer.from(header.slice(6), 'base64').toString('utf8'); } catch {}
    const separator = credentials.indexOf(':');
    const suppliedUser = separator < 0 ? '' : credentials.slice(0, separator);
    const suppliedPassword = separator < 0 ? '' : credentials.slice(separator + 1);
    const safeEqual = (left, right) => {
      const a = Buffer.from(left); const b = Buffer.from(right);
      return a.length === b.length && crypto.timingSafeEqual(a, b);
    };
    if (!safeEqual(suppliedUser, expectedUser) || !safeEqual(suppliedPassword, expectedPassword)) {
      res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Demo Max Books", charset="UTF-8"', 'Cache-Control': 'no-store', 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Sign in to continue.');
    }
  }
  if (req.url.startsWith('/api/inventory-packages')) return handleInventoryPackagesApi(req, res);
  if (req.url.startsWith('/api/inventory-shipments') || req.url.startsWith('/api/inventory-shipment-settings')) return handleInventoryShipmentsApi(req, res);
  if (req.url.startsWith('/api/bank-accounts') || req.url.startsWith('/api/journals') || req.url.startsWith('/api/journal-templates') || req.url.startsWith('/api/chart-accounts') || req.url.startsWith('/api/bank-statements') || req.url.startsWith('/api/transaction-rules') || req.url.startsWith('/api/banking-settings')) return handleBankingApi(req, res);
  if (req.url.startsWith('/api/delivery-challans')) return handleDeliveryChallansApi(req, res);
  if (req.url.startsWith('/api/credit-notes')) return handleCreditNotesApi(req, res);
  if (req.url.startsWith('/api/payments-received') || req.url.startsWith('/api/purchase-settings') || req.url.startsWith('/api/purchase-payment-modes')) return handlePurchasesApi(req, res);
  if (req.url.startsWith('/api/vendors') || req.url.startsWith('/api/purchase-bootstrap') || req.url.startsWith('/api/purchase-history') || req.url.startsWith('/api/purchase-comments') || req.url.startsWith('/api/purchase-attachments') || req.url.startsWith('/api/expense-taxes') || req.url.startsWith('/api/expense-settings') || req.url.startsWith('/api/expense-custom-fields')) return handlePurchasesApi(req, res);
  if (req.url.startsWith('/api/purchase-orders') || req.url.startsWith('/api/purchase-receives') || req.url.startsWith('/api/bills') || req.url.startsWith('/api/expenses') || req.url.startsWith('/api/recurring-expenses') || req.url.startsWith('/api/recurring-bills') || req.url.startsWith('/api/vendor-credits') || req.url.startsWith('/api/payments-made')) return handlePurchasesApi(req, res);
  if (req.url.startsWith('/api/retainer-invoices')) return handleRetainerInvoicesApi(req, res);
  if (req.url.startsWith('/api/recurring-invoices') || req.url.startsWith('/api/recurring-invoice-settings')) return handleRecurringInvoicesApi(req, res);
  if (req.url.startsWith('/api/pdf-templates') || req.url.startsWith('/api/organization-profile')) return handlePdfTemplatesApi(req, res);
  if (req.url.startsWith('/api/invoices') || req.url.startsWith('/api/invoice-')) return handleInvoicesApi(req, res);
  if (req.url.startsWith('/api/sales-orders') || req.url.startsWith('/api/sales-order-') || req.url.startsWith('/api/locations') || req.url.startsWith('/api/delivery-methods')) return handleSalesOrdersApi(req, res);
  if (req.url.startsWith('/api/quotes') || req.url.startsWith('/api/quote-') || req.url.startsWith('/api/salespersons')) return handleQuotesApi(req, res);
  if (req.url.startsWith('/api/customers') || req.url.startsWith('/api/customer-') || req.url.startsWith('/api/payment-terms') || req.url.startsWith('/api/currencies')) return handleCustomersApi(req, res);
  if (req.url.startsWith('/api/')) return handleItemsApi(req, res);
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const requested = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const file = path.resolve(root, requested);
  if (!file.startsWith(root + path.sep) && file !== path.join(root, 'index.html')) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  });
});
const port = Number(process.env.PORT) || 5000;
server.listen(port, '0.0.0.0', () => {
  console.log(`Inventory app listening on port ${port}`);
  runDueRecurringInvoices().catch(error => console.error('Recurring invoice catch-up failed:', error));
  const recurringInvoiceTimer = setInterval(() => runDueRecurringInvoices().catch(error => console.error('Recurring invoice scheduler failed:', error)), 24 * 60 * 60 * 1000);
  recurringInvoiceTimer.unref();
});
