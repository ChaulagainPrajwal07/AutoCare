/**
 * Standardized HTTP Response Formatter for AutoCare Nepal REST API.
 */
class HttpResponse {
  static success(res, data = null, message = "Success", statusCode = 200, meta = null) {
    const payload = {
      success: true,
      message,
      data
    };
    if (meta) payload.meta = meta;
    return res.status(statusCode).json(payload);
  }

  static error(res, message = "Internal Server Error", statusCode = 500, details = null) {
    const payload = {
      success: false,
      error: message
    };
    if (details) payload.details = details;
    return res.status(statusCode).json(payload);
  }

  static unauthorized(res, message = "Unauthorized access") {
    return this.error(res, message, 401);
  }

  static forbidden(res, message = "Forbidden - insufficient permissions") {
    return this.error(res, message, 403);
  }

  static notFound(res, message = "Resource not found") {
    return this.error(res, message, 404);
  }
}

module.exports = HttpResponse;
