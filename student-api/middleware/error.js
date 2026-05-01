const errorMiddleware = (req, res, next) => {
  res.status(404).json({
    message: "Route not found"
  });
};

module.exports = errorMiddleware;