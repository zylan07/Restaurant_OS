import { body, param, query, validationResult } from 'express-validator';
import { ApiResponse } from '../utils/ApiResponse.js';
import { TABLE_STATUS } from '../config/constants.js';

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return ApiResponse.fail(res, 400, 'Validation Error', errors.array());
  }
  next();
};

export const createTableValidator = [
  body('restaurant').isMongoId().withMessage('Valid Restaurant ID is required'),
  body('tableNumber').trim().notEmpty().withMessage('Table number is required'),
  body('capacity')
    .isInt({ min: 1 })
    .withMessage('Capacity must be a positive integer'),
  body('floor').optional().trim(),
  body('status')
    .optional()
    .isIn(Object.values(TABLE_STATUS))
    .withMessage('Invalid table status'),
  validate,
];

export const updateTableValidator = [
  param('id').isMongoId().withMessage('Invalid table ID'),
  body('tableNumber').optional().trim().notEmpty().withMessage('Table number cannot be empty'),
  body('capacity')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Capacity must be a positive integer'),
  body('floor').optional().trim(),
  body('status')
    .optional()
    .isIn(Object.values(TABLE_STATUS))
    .withMessage('Invalid table status'),
  validate,
];

export const tableQueryValidator = [
  query('restaurant').optional().isMongoId().withMessage('Invalid restaurant ID'),
  validate,
];

export const tableIdParamValidator = [
  param('id').isMongoId().withMessage('Invalid table ID'),
  validate,
];
