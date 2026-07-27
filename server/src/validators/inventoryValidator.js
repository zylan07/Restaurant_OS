import { body, param, query, validationResult } from 'express-validator';
import { ApiResponse } from '../utils/ApiResponse.js';

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return ApiResponse.fail(res, 400, 'Validation Error', errors.array());
  }
  next();
};

export const createInventoryItemValidator = [
  body('restaurant').isMongoId().withMessage('Valid Restaurant ID is required'),
  body('ingredientName').trim().notEmpty().withMessage('Ingredient name is required'),
  body('quantity')
    .isFloat({ min: 0 })
    .withMessage('Quantity must be a non-negative number'),
  body('unit').trim().notEmpty().withMessage('Measurement unit is required'),
  body('minimumStock')
    .isFloat({ min: 0 })
    .withMessage('Minimum stock threshold must be a non-negative number'),
  validate,
];

export const updateInventoryItemValidator = [
  param('id').isMongoId().withMessage('Invalid inventory item ID'),
  body('ingredientName').optional().trim().notEmpty().withMessage('Ingredient name cannot be empty'),
  body('quantity')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Quantity must be a non-negative number'),
  body('unit').optional().trim().notEmpty().withMessage('Unit cannot be empty'),
  body('minimumStock')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Minimum stock threshold must be a non-negative number'),
  validate,
];

export const inventoryQueryValidator = [
  query('restaurant').optional().isMongoId().withMessage('Invalid restaurant ID'),
  query('status').optional().trim(),
  validate,
];

export const inventoryIdParamValidator = [
  param('id').isMongoId().withMessage('Invalid inventory item ID'),
  validate,
];
