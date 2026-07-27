import jwt from 'jsonwebtoken';
import { ROLES } from '../config/constants.js';

/**
 * Generates a multi-tenant JWT token for authenticated users
 * Supports both object user parameter (user) and legacy parameters (userId, role)
 * Payload contains: id, userId, role, restaurantId, branchId, permissions, tokenVersion
 * Expiration rules:
 * - Customer: 30 days ('30d')
 * - Restaurant Owner (Admin) & Staff: 12 hours ('12h')
 * - Platform Super Admin: 8 hours ('8h')
 */
export const generateToken = (userOrId, roleOrCustomExpiresIn = null) => {
  const secret = process.env.JWT_SECRET || 'fallback_jwt_secret_key_restaurant_os';

  let userId;
  let role;
  let restaurantId = null;
  let branchId = null;
  let permissions = [];
  let tokenVersion = 1;

  if (typeof userOrId === 'object' && userOrId !== null) {
    userId = userOrId._id || userOrId.id;
    role = userOrId.role;
    restaurantId = userOrId.restaurant || null;
    branchId = userOrId.branch || null;
    permissions = userOrId.permissions || [];
    tokenVersion = userOrId.tokenVersion || 1;
  } else {
    userId = userOrId;
    role = roleOrCustomExpiresIn || ROLES.CUSTOMER;
  }

  let expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  if (role === ROLES.CUSTOMER) {
    expiresIn = '30d';
  } else if (role === ROLES.SUPER_ADMIN) {
    expiresIn = '8h';
  } else if (role) {
    expiresIn = '12h';
  }

  const payload = {
    id: userId,
    userId,
    role,
    restaurantId,
    branchId,
    permissions,
    tokenVersion,
  };

  return jwt.sign(payload, secret, { expiresIn });
};
