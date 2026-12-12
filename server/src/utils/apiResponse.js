function sendSuccess(res, { statusCode = 200, message = 'সফল হয়েছে', data = null, meta = undefined } = {}) {
  const payload = { success: true, message, data };
  if (meta !== undefined) {
    payload.meta = meta;
  }
  return res.status(statusCode).json(payload);
}

function sendError(res, { statusCode = 400, message = 'একটি সমস্যা হয়েছে', errors = undefined } = {}) {
  const payload = { success: false, message };
  if (errors !== undefined) {
    payload.errors = errors;
  }
  return res.status(statusCode).json(payload);
}

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
  sendSuccess,
  sendError,
  asyncHandler,
};
