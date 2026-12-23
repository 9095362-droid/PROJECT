
const notFoundHandler = (req, res, next) => {
  const error = new Error('הנתיב המבוקש לא נמצא');
  error.status = 404;
  next(error);
};

const generalErrorHandler = (err, req, res, next) => {
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    error: {
      type: statusCode === 404 ? "not found error" : "server error",
      message: err.message
    }
  });
};

module.exports = {
  notFoundHandler,
  generalErrorHandler
};