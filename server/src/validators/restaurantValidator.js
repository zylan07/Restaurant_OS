import { body, param, validationResult } from 'express-validator';
import { ApiResponse } from '../utils/ApiResponse.js';

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return ApiResponse.fail(res, 400, 'Validation Error', errors.array());
  }
  next();
};

export const createRestaurantValidator = [
  body('name').trim().notEmpty().withMessage('Restaurant name is required'),
  body('slug')
    .trim()
    .notEmpty()
    .withMessage('Slug is required')
    .isSlug()
    .withMessage('Invalid slug format (lowercase alphanumeric and hyphens only)'),
  body('email').isEmail().normalizeEmail().withMessage('Valid contact email is required'),
  body('phone').trim().notEmpty().withMessage('Contact phone number is required'),
  body('currency').optional().trim().isLength({ min: 3, max: 3 }).withMessage('Currency code must be 3 letters (e.g. USD)'),
  body('taxPercentage')
    .optional()
    .isFloat({ min: 0, max: 100 })
    .withMessage('Tax percentage must be between 0 and 100'),
  validate,
];

export const updateRestaurantValidator = [
  param('id').isMongoId().withMessage('Invalid restaurant ID'),
  body('name').optional().trim().notEmpty().withMessage('Restaurant name cannot be empty'),
  body('email').optional().isEmail().normalizeEmail().withMessage('Valid contact email is required'),
  body('phone').optional().trim().notEmpty().withMessage('Phone number cannot be empty'),
  body('taxPercentage')
    .optional()
    .isFloat({ min: 0, max: 100 })
    .withMessage('Tax percentage must be between 0 and 100'),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
  validate,
];

export const restaurantIdParamValidator = [
  param('id').notEmpty().withMessage('Restaurant identifier is required'),
  validate,
];
