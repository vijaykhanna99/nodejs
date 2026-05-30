function healthCheck(req, res) {
  res.json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    memory: process.memoryUsage(),
    version: process.env.npm_package_version || '1.0.0',
  });
}

function readiness(req, res) {
  // Extend this to check DB connectivity before confirming ready
  res.json({ status: 'READY' });
}

module.exports = { healthCheck, readiness };
