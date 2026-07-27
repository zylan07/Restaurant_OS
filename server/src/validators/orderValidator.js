import { body, param, query, validationResult } from 'express-validator';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ORDER_STATUS, PAYMENT_STATUS } from '../config/constants.js';

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return ApiResponse.fail(res, 400, 'Validation Error', errors.array());
  }
  next();
};

export const createOrderValidator = [
  body('restaurant').isMongoId().withMessage('Valid Restaurant ID is required'),
  body('table').optional().isMongoId().withMessage('Invalid Table ID'),
  body('waiter').optional().isMongoId().withMessage('Invalid Waiter User ID'),
  body('items')
    .isArray({ min: 1 })
    .withMessage('Order must contain an array of items with at least 1 item'),
  body('items.*.menuItem').isMongoId().withMessage('Valid MenuItem ID is required'),
  body('items.*.quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be an integer of at least 1'),
  body('items.*.notes').optional().trim(),
  body('kitchenNotes').optional().trim(),
  body('specialInstructions').optional().trim(),
  validate,
];

export const updateOrderValidator = [
  param('id').isMongoId().withMessage('Invalid order ID'),
  body('status')
    .optional()
    .isIn(Object.values(ORDER_STATUS))
    .withMessage('Invalid order status'),
  body('paymentStatus')
    .optional()
    .isIn(Object.values(PAYMENT_STATUS))
    .withMessage('Invalid payment status'),
  body('waiter').optional().isMongoId().withMessage('Invalid Waiter User ID'),
  body('kitchenNotes').optional().trim(),
  body('specialInstructions').optional().trim(),
  validate,
];

export const orderQueryValidator = [
  query('restaurant').optional().isMongoId().withMessage('Invalid restaurant ID'),
  query('table').optional().isMongoId().withMessage('Invalid table ID'),
  query('status').optional().trim(),
  query('paymentStatus').optional().trim(),
  validate,
];

export const orderIdParamValidator = [
  param('id').isMongoId().withMessage('Invalid order ID'),
  validate,
];
