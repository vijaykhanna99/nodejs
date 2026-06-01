async function promisePool(tasks, concurrency = 5) {
  const results = [];
  const executing = new Set();

  for (const task of tasks) {
    const p = Promise.resolve().then(() => task());
    results.push(p);
    executing.add(p);
    p.finally(() => executing.delete(p));

    if (executing.size >= concurrency) {
      await Promise.race(executing);
    }
  }

  return Promise.allSettled(results);
}

async function mapWithPool(items, mapper, concurrency = 5) {
  const tasks = items.map(item => () => mapper(item));
  const settled = await promisePool(tasks, concurrency);
  return settled.map((r, i) => {
    if (r.status === 'rejected') throw r.reason;
    return r.value;
  });
}

module.exports = { promisePool, mapWithPool };
