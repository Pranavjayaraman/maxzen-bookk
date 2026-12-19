const http = require('http');
const fs = require('fs');
const path = require('path');
const { handleItemsApi } = require('./items-api');
const { handleCustomersApi } = require('./customers-api');
const { handleQuotesApi } = require('./quotes-api');
const { handleSalesOrdersApi } = require('./sales-orders-api');
const { handleInvoicesApi } = require('./invoices-api');
const { handleRecurringInvoicesApi } = require('./recurring-invoices-api');
const { handlePdfTemplatesApi } = require('./pdf-templates-api');
const { handleRetainerInvoicesApi } = require('./retainer-invoices-api');
const { handleDeliveryChallansApi } = require('./delivery-challans-api');
const { handlePurchasesApi } = require('./purchases-api');
const { handleCreditNotesApi } = require('./credit-notes-api');

const root = path.join(__dirname, 'public');
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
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
server.listen(5000, '127.0.0.1', () => console.log('Local inventory app: http://127.0.0.1:5000'));
