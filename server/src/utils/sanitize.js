function sanitizeValue(val) {
  if (typeof val === 'string') {
    return val.trim();
  }
  if (Array.isArray(val)) {
    return val.map(sanitizeValue);
  }
  if (val && typeof val === 'object') {
    const clean = {};
    for (const key of Object.keys(val)) {
      if (key.startsWith('$') || key.includes('__proto__') || key === 'constructor' || key === 'prototype') {
        continue;
      }
      clean[key] = sanitizeValue(val[key]);
    }
    return clean;
  }
  return val;
}

function sanitizeRequest(req, _res, next) {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeValue(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    req.query = sanitizeValue(req.query);
  }
  if (req.params && typeof req.params === 'object') {
    req.params = sanitizeValue(req.params);
  }
  next();
}

module.exports = { sanitizeValue, sanitizeRequest };
