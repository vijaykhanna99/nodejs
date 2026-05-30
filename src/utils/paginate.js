const { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } = require('../config/constants');

function getPagination(query) {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(MAX_PAGE_SIZE, parseInt(query.limit, 10) || DEFAULT_PAGE_SIZE);
  const offset = (page - 1) * limit;
  return { page, limit, offset };
}

function paginatedResponse(items, total, page, limit) {
  return {
    data: items,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1,
    },
  };
}

module.exports = { getPagination, paginatedResponse };
