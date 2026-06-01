const zlib = require('zlib');

const COMPRESSIBLE = /^(text\/|application\/(json|javascript|xml|xhtml\+xml))/i;
const MIN_SIZE = 1024; // only compress if body > 1KB

function compression(options = {}) {
  const { threshold = MIN_SIZE } = options;

  return (req, res, next) => {
    const acceptEncoding = req.headers['accept-encoding'] || '';
    const originalJson = res.json.bind(res);
    const originalSend = res.send.bind(res);

    function compressAndSend(body, sendFn) {
      const str = typeof body === 'string' ? body : JSON.stringify(body);
      const contentType = res.getHeader('Content-Type') || '';

      if (!COMPRESSIBLE.test(contentType) || Buffer.byteLength(str) < threshold) {
        return sendFn(body);
      }

      if (/\bbr\b/.test(acceptEncoding)) {
        zlib.brotliCompress(str, (err, result) => {
          if (err) return sendFn(body);
          res.setHeader('Content-Encoding', 'br');
          res.setHeader('Vary', 'Accept-Encoding');
          res.end(result);
        });
      } else if (/\bgzip\b/.test(acceptEncoding)) {
        zlib.gzip(str, (err, result) => {
          if (err) return sendFn(body);
          res.setHeader('Content-Encoding', 'gzip');
          res.setHeader('Vary', 'Accept-Encoding');
          res.end(result);
        });
      } else {
        sendFn(body);
      }
    }

    res.json = body => compressAndSend(body, originalJson);
    res.send = body => compressAndSend(body, originalSend);

    next();
  };
}

module.exports = compression;
