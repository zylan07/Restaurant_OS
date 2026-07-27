import { body, param, query, validationResult } from 'express-validator';
import { ApiResponse } from '../utils/ApiResponse.js';

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return ApiResponse.fail(res, 400, 'Validation Error', errors.array());
  }
  next();
};

export const createMenuCategoryValidator = [
  body('restaurant').isMongoId().withMessage('Valid Restaurant ID is required'),
  body('name').trim().notEmpty().withMessage('Category name is required'),
  body('description').optional().trim(),
  body('displayOrder')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Display order must be a non-negative integer'),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
  validate,
];

export const updateMenuCategoryValidator = [
  param('id').isMongoId().withMessage('Invalid menu category ID'),
  body('name').optional().trim().notEmpty().withMessage('Category name cannot be empty'),
  body('description').optional().trim(),
  body('displayOrder')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Display order must be a non-negative integer'),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
  validate,
];

export const menuCategoryQueryValidator = [
  query('restaurant').optional().isMongoId().withMessage('Invalid restaurant ID'),
  validate,
];

export const menuCategoryIdParamValidator = [
  param('id').isMongoId().withMessage('Invalid menu category ID'),
  validate,
];
