function success(res, data, statusCode = 200) {
  return res.status(statusCode).json({ success: true, data });
}

function failure(res, message, statusCode = 400) {
  return res.status(statusCode).json({ success: false, error: message });
}

function paginate(res, items, total, page, limit) {
  return res.json({
    success: true,
    data: items,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      pages: Math.ceil(total / limit),
    },
  });
}

module.exports = { success, failure, paginate };
