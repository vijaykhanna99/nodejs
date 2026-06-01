const crypto = require('crypto');

function etag(req, res, next) {
  const originalJson = res.json.bind(res);

  res.json = function (body) {
    const payload = JSON.stringify(body);
    const tag = `"${crypto.createHash('md5').update(payload).digest('hex')}"`;

    res.setHeader('ETag', tag);

    if (req.headers['if-none-match'] === tag) {
      return res.status(304).end();
    }

    return originalJson(body);
  };

  next();
}

module.exports = etag;
