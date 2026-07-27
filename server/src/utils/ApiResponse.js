/**
 * Standardized API Response Helper
 */
export class ApiResponse {
  static success(res, statusCode = 200, message = 'Success', data = null) {
    return res.status(statusCode).json({
      status: 'success',
      message,
      data,
    });
  }

  static fail(res, statusCode = 400, message = 'Failure', errors = null) {
    return res.status(statusCode).json({
      status: 'fail',
      message,
      errors,
    });
  }
}
