import authService from '../services/authService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

class AuthController {
  /**
   * Register a new Restaurant Owner account (Public SaaS self-registration)
   * POST /api/v1/auth/register
   */
  async register(req, res, next) {
    try {
      const result = await authService.registerUser(req.body);
      return ApiResponse.success(res, 201, 'Restaurant Owner account created successfully', result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Google OAuth Authentication
   * POST /api/v1/auth/google
   */
  async googleAuth(req, res, next) {
    try {
      const result = await authService.googleAuth(req.body);
      return ApiResponse.success(res, 200, 'Google authentication successful', result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Create internal staff account (Admin Only)
   * POST /api/v1/auth/create-staff
   */
  async createStaff(req, res, next) {
    try {
      const staffUser = await authService.createStaffUser(req.user, req.body);
      return ApiResponse.success(res, 201, 'Staff member account created successfully', { user: staffUser });
    } catch (error) {
      next(error);
    }
  }

  /**
   * User login authentication
   * POST /api/v1/auth/login
   */
  async login(req, res, next) {
    try {
      const result = await authService.loginUser(req.body);
      return ApiResponse.success(res, 200, 'Login successful', result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get current authenticated user profile
   * GET /api/v1/auth/me
   */
  async getCurrentUser(req, res, next) {
    try {
      const user = await authService.getUserProfile(req.user._id);
      return ApiResponse.success(res, 200, 'Current user profile fetched', { user });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update current user profile
   * PUT /api/v1/auth/profile
   */
  async updateProfile(req, res, next) {
    try {
      const updatedUser = await authService.updateUserProfile(req.user._id, req.body);
      return ApiResponse.success(res, 200, 'Profile updated successfully', { user: updatedUser });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Logout user (Stateless JWT clearance)
   * POST /api/v1/auth/logout
   */
  async logout(req, res, next) {
    try {
      return ApiResponse.success(res, 200, 'Logged out successfully', null);
    } catch (error) {
      next(error);
    }
  }
}

export default new AuthController();
