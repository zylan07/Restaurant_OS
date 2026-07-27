import { body, param, query, validationResult } from 'express-validator';
import { ApiResponse } from '../utils/ApiResponse.js';
import { RESERVATION_STATUS } from '../config/constants.js';

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return ApiResponse.fail(res, 400, 'Validation Error', errors.array());
  }
  next();
};

export const createReservationValidator = [
  body('restaurant').isMongoId().withMessage('Valid Restaurant ID is required'),
  body('customer').optional().isMongoId().withMessage('Invalid Customer ID'),
  body('table').optional().isMongoId().withMessage('Invalid Table ID'),
  body('reservationTime')
    .isISO8601()
    .withMessage('Valid ISO8601 reservation date & time is required'),
  body('guests')
    .isInt({ min: 1 })
    .withMessage('Number of guests must be at least 1'),
  body('specialRequests').optional().trim(),
  validate,
];

export const updateReservationValidator = [
  param('id').isMongoId().withMessage('Invalid reservation ID'),
  body('table').optional().isMongoId().withMessage('Invalid Table ID'),
  body('reservationTime').optional().isISO8601().withMessage('Valid ISO8601 reservation date & time is required'),
  body('guests').optional().isInt({ min: 1 }).withMessage('Number of guests must be at least 1'),
  body('status')
    .optional()
    .isIn(Object.values(RESERVATION_STATUS))
    .withMessage('Invalid reservation status'),
  body('specialRequests').optional().trim(),
  validate,
];

export const reservationQueryValidator = [
  query('restaurant').optional().isMongoId().withMessage('Invalid restaurant ID'),
  query('status').optional().trim(),
  query('date').optional().isISO8601().withMessage('Invalid date filter'),
  validate,
];

export const reservationIdParamValidator = [
  param('id').isMongoId().withMessage('Invalid reservation ID'),
  validate,
];
