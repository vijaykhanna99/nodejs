function slugify(text, separator = '-') {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')  // strip accents
    .replace(/[^a-z0-9\s-]/g, '')     // remove non-alphanumeric
    .replace(/\s+/g, separator)        // spaces to separator
    .replace(/-{2,}/g, separator)      // collapse multiple separators
    .replace(/^-+|-+$/g, '');          // trim leading/trailing separator
}

function unslugify(slug, separator = '-') {
  return slug
    .split(separator)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

module.exports = { slugify, unslugify };
