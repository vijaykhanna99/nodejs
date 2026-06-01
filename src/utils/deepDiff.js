function deepDiff(original, updated, path = '') {
  const changes = [];

  const allKeys = new Set([...Object.keys(original), ...Object.keys(updated)]);

  for (const key of allKeys) {
    const fullPath = path ? `${path}.${key}` : key;
    const oldVal = original[key];
    const newVal = updated[key];

    if (!(key in original)) {
      changes.push({ type: 'added', path: fullPath, value: newVal });
    } else if (!(key in updated)) {
      changes.push({ type: 'removed', path: fullPath, value: oldVal });
    } else if (
      oldVal !== null && newVal !== null &&
      typeof oldVal === 'object' && typeof newVal === 'object' &&
      !Array.isArray(oldVal) && !Array.isArray(newVal)
    ) {
      changes.push(...deepDiff(oldVal, newVal, fullPath));
    } else if (JSON.stringify(oldVal) !== JSON.stringify(newVal)) {
      changes.push({ type: 'changed', path: fullPath, oldValue: oldVal, newValue: newVal });
    }
  }

  return changes;
}

function hasDiff(original, updated) {
  return deepDiff(original, updated).length > 0;
}

module.exports = { deepDiff, hasDiff };
