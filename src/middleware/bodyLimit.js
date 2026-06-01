function bodyLimit(maxBytes = 10 * 1024) {
  return (req, res, next) => {
    const contentLength = parseInt(req.headers['content-length'] || '0', 10);

    if (contentLength > maxBytes) {
      return res.status(413).json({
        success: false,
        error: `Request body too large. Maximum allowed size is ${formatBytes(maxBytes)}.`,
      });
    }

    let received = 0;
    req.on('data', chunk => {
      received += chunk.length;
      if (received > maxBytes) {
        req.destroy();
        res.status(413).json({
          success: false,
          error: 'Request body exceeded size limit.',
        });
      }
    });

    next();
  };
}

function parseLimit(limit) {
  if (typeof limit === 'number') return limit;
  const match = String(limit).match(/^(\d+)(kb|mb|gb)?$/i);
  if (!match) throw new Error(`Invalid limit format: ${limit}`);
  const value = parseInt(match[1], 10);
  const unit = (match[2] || '').toLowerCase();
  return value * ({ kb: 1024, mb: 1024 ** 2, gb: 1024 ** 3 }[unit] || 1);
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
}

module.exports = (limit = process.env.MAX_REQUEST_BODY_SIZE || '10kb') =>
  bodyLimit(parseLimit(limit));
