// @ts-check
'use strict';

// Serves the Docusaurus build with security headers.
// The http-server CLI cannot set arbitrary response headers and Cloud Run has
// no response-header setting, so the server is started through its API.
// Options not set here keep the CLI defaults (cache 3600s, etc.).

const { createServer } = require('http-server');

const SECURITY_HEADERS = {
  // hkdocs.com is only reachable over HTTPS (Cloud Run domain mapping), so the
  // long max-age carries no rollback risk. includeSubDomains/preload are left
  // out on purpose: no subdomain is in use and they would bind future ones.
  'Strict-Transport-Security': 'max-age=63072000',
  'X-Content-Type-Options': 'nosniff',
  // X-Frame-Options for older browsers, frame-ancestors for current ones.
  // Only frame-ancestors is set: a full CSP would break Docusaurus inline scripts.
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "frame-ancestors 'none'",
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

const port = Number(process.env.PORT) || 8080;

createServer({
  root: './build',
  gzip: true,
  brotli: true,
  headers: SECURITY_HEADERS,
}).listen(port, () => {
  console.log(`Serving ./build on port ${port}`);
});

// PID 1 in a container gets no default signal handlers; without this Cloud Run
// waits out the grace period before SIGKILL on every instance shutdown.
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => process.exit(0));
}
