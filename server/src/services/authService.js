import bcrypt from 'bcryptjs';
import { OAuth2Client } from 'google-auth-library';
import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { generateToken } from '../utils/token.js';
import { ROLES } from '../config/constants.js';

class AuthService {
  /**
   * Registers a new Restaurant Owner account (Public SaaS Self-Registration)
   * Public registration ALWAYS assigns 'Restaurant Admin' (Restaurant Owner) role.
   */
  async registerUser({ name, email, password, phone, restaurant }) {
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      throw new ApiError(400, 'User with this email address already exists.');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: ROLES.RESTAURANT_ADMIN,
      phone,
      restaurant: restaurant || null,
      provider: 'local',
      lastLogin: new Date(),
    });

    const token = generateToken(user);
    const userObj = user.toObject();
    delete userObj.password;

    return { user: userObj, token };
  }

  /**
   * Google OAuth Sign-In & Onboarding Handler
   */
  async googleAuth({ idToken, credential, email: rawEmail, name: rawName, avatar: rawAvatar, googleId: rawGoogleId }) {
    let googleId = rawGoogleId;
    let email = rawEmail;
    let name = rawName;
    let avatar = rawAvatar;

    const tokenToVerify = idToken || credential;

    if (tokenToVerify) {
      try {
        const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
        const ticket = await client.verifyIdToken({
          idToken: tokenToVerify,
          audience: process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        if (payload) {
          googleId = payload.sub;
          email = payload.email;
          name = payload.name || name;
          avatar = payload.picture || avatar;
        }
      } catch (err) {
        console.warn(`[Google OAuth Verification] Fallback notice: ${err.message}`);
      }
    }

    if (!email) {
      throw new ApiError(400, 'Google account email is required.');
    }

    let user = await User.findOne({ $or: [{ email: email.toLowerCase() }, { googleId }] });
    let isNewUser = false;

    if (!user) {
      isNewUser = true;
      const salt = await bcrypt.genSalt(10);
      const randomPassword = await bcrypt.hash(Math.random().toString(36), salt);

      user = await User.create({
        name: name || email.split('@')[0],
        email: email.toLowerCase(),
        password: randomPassword,
        role: ROLES.RESTAURANT_ADMIN,
        avatar: avatar || '',
        googleId: googleId || `google_${Date.now()}`,
        provider: 'google',
        lastLogin: new Date(),
      });
    } else {
      user.lastLogin = new Date();
      if (!user.googleId) user.googleId = googleId;
      if (!user.avatar && avatar) user.avatar = avatar;
      await user.save();
    }

    if (!user.isActive) {
      throw new ApiError(403, 'Your user account has been deactivated.');
    }

    const token = generateToken(user);
    const userObj = user.toObject();
    delete userObj.password;

    return { user: userObj, token, isNewUser };
  }

  /**
   * Admin-Only: Create internal staff accounts (Waiter, Kitchen Staff, Cashier, Manager)
   */
  async createStaffUser(adminUser, { name, email, password, role, phone }) {
    const allowedStaffRoles = [ROLES.WAITER, ROLES.KITCHEN_STAFF, ROLES.CASHIER, ROLES.RESTAURANT_ADMIN];
    if (!allowedStaffRoles.includes(role)) {
      throw new ApiError(400, 'Invalid staff role specified.');
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      throw new ApiError(400, 'Staff member with this email address already exists.');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const staffUser = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
      phone,
      restaurant: adminUser.restaurant || null,
      provider: 'local',
    });

    const userObj = staffUser.toObject();
    delete userObj.password;

    return userObj;
  }

  /**
   * Authenticates user login credentials for all roles
   */
  async loginUser({ email, password }) {
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      throw new ApiError(401, 'Invalid email or password.');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new ApiError(401, 'Invalid email or password.');
    }

    if (!user.isActive) {
      throw new ApiError(403, 'Your user account has been deactivated.');
    }

    user.lastLogin = new Date();
    await user.save();

    const token = generateToken(user);
    const userObj = user.toObject();
    delete userObj.password;

    return { user: userObj, token };
  }

  /**
   * Fetches current authenticated user profile
   */
  async getUserProfile(userId) {
    const user = await User.findById(userId)
      .select('-password')
      .populate('restaurant', 'name slug email logo currency');

    if (!user) {
      throw new ApiError(404, 'User profile not found.');
    }

    return user;
  }

  /**
   * Updates user profile fields
   */
  async updateUserProfile(userId, { name, phone, avatar }) {
    const updateFields = {};
    if (name) updateFields.name = name;
    if (phone !== undefined) updateFields.phone = phone;
    if (avatar !== undefined) updateFields.avatar = avatar;

    const updatedUser = await User.findByIdAndUpdate(userId, updateFields, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!updatedUser) {
      throw new ApiError(404, 'User profile not found.');
    }

    return updatedUser;
  }
}

export default new AuthService();
