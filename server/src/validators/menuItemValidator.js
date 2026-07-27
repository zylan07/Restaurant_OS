import { body, param, query, validationResult } from 'express-validator';
import { ApiResponse } from '../utils/ApiResponse.js';

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return ApiResponse.fail(res, 400, 'Validation Error', errors.array());
  }
  next();
};

export const createMenuItemValidator = [
  body('restaurant').isMongoId().withMessage('Valid Restaurant ID is required'),
  body('category').isMongoId().withMessage('Valid Menu Category ID is required'),
  body('name').trim().notEmpty().withMessage('Item name is required'),
  body('description').optional().trim(),
  body('price')
    .isFloat({ gt: 0 })
    .withMessage('Price must be a number strictly greater than 0'),
  body('image').optional().trim(),
  body('isAvailable').optional().isBoolean().withMessage('isAvailable must be a boolean'),
  body('preparationTime')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Preparation time must be at least 1 minute'),
  body('ingredients')
    .optional()
    .isArray()
    .withMessage('Ingredients must be an array of strings'),
  validate,
];

export const updateMenuItemValidator = [
  param('id').isMongoId().withMessage('Invalid menu item ID'),
  body('category').optional().isMongoId().withMessage('Valid Menu Category ID is required'),
  body('name').optional().trim().notEmpty().withMessage('Item name cannot be empty'),
  body('description').optional().trim(),
  body('price')
    .optional()
    .isFloat({ gt: 0 })
    .withMessage('Price must be a number strictly greater than 0'),
  body('image').optional().trim(),
  body('isAvailable').optional().isBoolean().withMessage('isAvailable must be a boolean'),
  body('preparationTime')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Preparation time must be at least 1 minute'),
  body('ingredients')
    .optional()
    .isArray()
    .withMessage('Ingredients must be an array of strings'),
  validate,
];

export const menuItemQueryValidator = [
  query('restaurant').optional().isMongoId().withMessage('Invalid restaurant ID'),
  query('category').optional().isMongoId().withMessage('Invalid category ID'),
  query('search').optional().trim(),
  validate,
];

export const menuItemIdParamValidator = [
  param('id').isMongoId().withMessage('Invalid menu item ID'),
  validate,
];
