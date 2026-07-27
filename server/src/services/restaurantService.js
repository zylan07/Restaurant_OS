import Restaurant from '../models/Restaurant.js';
import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';

class RestaurantService {
  async getAllRestaurants(query = {}) {
    const { search, isActive, limit = 20, page = 1 } = query;
    const filter = {};

    if (isActive !== undefined) {
      filter.isActive = isActive === 'true';
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { slug: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [restaurants, total] = await Promise.all([
      Restaurant.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Restaurant.countDocuments(filter),
    ]);

    return {
      restaurants,
      meta: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    };
  }

  async getRestaurantByIdOrSlug(idOrSlug) {
    const isMongoId = idOrSlug.match(/^[0-9a-fA-F]{24}$/);
    const query = isMongoId ? { _id: idOrSlug } : { slug: idOrSlug.toLowerCase() };

    const restaurant = await Restaurant.findOne(query);
    if (!restaurant) {
      throw new ApiError(404, 'Restaurant not found.');
    }
    return restaurant;
  }

  async createRestaurant(data, creatorUser = null) {
    const existingSlug = await Restaurant.findOne({ slug: data.slug.toLowerCase() });
    if (existingSlug) {
      throw new ApiError(400, `Restaurant slug '${data.slug}' is already taken.`);
    }

    const restaurant = await Restaurant.create({
      ...data,
      slug: data.slug.toLowerCase(),
    });

    // If created by a Restaurant Admin during setup wizard, update user's restaurant field in MongoDB Atlas
    if (creatorUser && creatorUser._id) {
      await User.findByIdAndUpdate(creatorUser._id, { restaurant: restaurant._id });
    }

    return restaurant;
  }

  async updateRestaurant(id, updateData) {
    if (updateData.slug) {
      const existingSlug = await Restaurant.findOne({
        slug: updateData.slug.toLowerCase(),
        _id: { $ne: id },
      });
      if (existingSlug) {
        throw new ApiError(400, `Restaurant slug '${updateData.slug}' is already taken.`);
      }
      updateData.slug = updateData.slug.toLowerCase();
    }

    const restaurant = await Restaurant.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!restaurant) {
      throw new ApiError(404, 'Restaurant not found for update.');
    }
    return restaurant;
  }

  async deleteRestaurant(id) {
    const restaurant = await Restaurant.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );
    if (!restaurant) {
      throw new ApiError(404, 'Restaurant not found.');
    }
    return restaurant;
  }
}

export default new RestaurantService();
