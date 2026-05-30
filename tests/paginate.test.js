const { getPagination, paginatedResponse } = require('../src/utils/paginate');

describe('getPagination', () => {
  it('uses defaults when query is empty', () => {
    const { page, limit, offset } = getPagination({});
    expect(page).toBe(1);
    expect(limit).toBe(20);
    expect(offset).toBe(0);
  });

  it('calculates offset correctly', () => {
    const { offset } = getPagination({ page: '3', limit: '10' });
    expect(offset).toBe(20);
  });

  it('caps limit at MAX_PAGE_SIZE', () => {
    const { limit } = getPagination({ limit: '9999' });
    expect(limit).toBe(100);
  });
});

describe('paginatedResponse', () => {
  it('sets hasNext and hasPrev correctly', () => {
    const result = paginatedResponse([], 50, 2, 10);
    expect(result.pagination.hasNext).toBe(true);
    expect(result.pagination.hasPrev).toBe(true);
    expect(result.pagination.pages).toBe(5);
  });
});
