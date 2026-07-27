import { body, param, query, validationResult } from 'express-validator';
import { ApiResponse } from '../utils/ApiResponse.js';
import { PAYMENT_METHOD, PAYMENT_STATUS } from '../config/constants.js';

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return ApiResponse.fail(res, 400, 'Validation Error', errors.array());
  }
  next();
};

export const generateBillValidator = [
  body('order').isMongoId().withMessage('Valid Order ID is required'),
  body('discount')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Discount cannot be negative'),
  body('paymentMethod')
    .optional()
    .isIn(Object.values(PAYMENT_METHOD))
    .withMessage('Invalid payment method'),
  body('paymentStatus')
    .optional()
    .isIn(Object.values(PAYMENT_STATUS))
    .withMessage('Invalid payment status'),
  validate,
];

export const updateBillStatusValidator = [
  param('id').isMongoId().withMessage('Invalid bill ID'),
  body('paymentStatus')
    .notEmpty()
    .isIn(Object.values(PAYMENT_STATUS))
    .withMessage('Valid payment status is required'),
  body('paymentMethod')
    .optional()
    .isIn(Object.values(PAYMENT_METHOD))
    .withMessage('Invalid payment method'),
  validate,
];

export const billQueryValidator = [
  query('restaurant').optional().isMongoId().withMessage('Invalid restaurant ID'),
  query('paymentStatus').optional().trim(),
  query('paymentMethod').optional().trim(),
  validate,
];

export const billIdParamValidator = [
  param('id').isMongoId().withMessage('Invalid bill ID'),
  validate,
];
