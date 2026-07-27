import { param, query, validationResult } from 'express-validator';
import { ApiResponse } from '../utils/ApiResponse.js';

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return ApiResponse.fail(res, 400, 'Validation Error', errors.array());
  }
  next();
};

export const notificationQueryValidator = [
  query('isRead').optional().isBoolean().withMessage('isRead must be a boolean'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  validate,
];

export const notificationIdParamValidator = [
  param('id').isMongoId().withMessage('Invalid notification ID'),
  validate,
];
