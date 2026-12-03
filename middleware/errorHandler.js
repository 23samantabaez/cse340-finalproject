function errorHandler(error, req, res, next) {
  console.error(error);

  const statusCode = error.status || 500;

  res.status(statusCode).render("errors/error", {
    title: statusCode === 404 ? "Page Not Found" : "Server Error",
    message:
      statusCode === 404
        ? "The page you requested could not be found."
        : "Something went wrong. Please try again later."
  });
}

export default errorHandler;