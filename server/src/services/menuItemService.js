import MenuItem from '../models/MenuItem.js';
import MenuCategory from '../models/MenuCategory.js';
import Restaurant from '../models/Restaurant.js';
import { ApiError } from '../utils/ApiError.js';

class MenuItemService {
  async getMenuItems(query = {}) {
    const { restaurant, category, isAvailable, search, page = 1, limit = 50 } = query;
    const filter = {};

    if (restaurant) filter.restaurant = restaurant;
    if (category) filter.category = category;
    if (isAvailable !== undefined) filter.isAvailable = isAvailable === 'true';

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [items, total] = await Promise.all([
      MenuItem.find(filter)
        .populate('category', 'name displayOrder')
        .populate('restaurant', 'name slug')
        .sort({ name: 1 })
        .skip(skip)
        .limit(parseInt(limit)),
      MenuItem.countDocuments(filter),
    ]);

    return {
      items,
      meta: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    };
  }

  async getMenuItemById(id) {
    const item = await MenuItem.findById(id)
      .populate('category', 'name displayOrder')
      .populate('restaurant', 'name slug');

    if (!item) {
      throw new ApiError(404, 'Menu item not found.');
    }
    return item;
  }

  async createMenuItem(data) {
    const restaurantExists = await Restaurant.findById(data.restaurant);
    if (!restaurantExists) {
      throw new ApiError(404, 'Referenced restaurant not found.');
    }

    const categoryExists = await MenuCategory.findById(data.category);
    if (!categoryExists) {
      throw new ApiError(404, 'Referenced menu category not found.');
    }

    if (data.price <= 0) {
      throw new ApiError(400, 'Price must be strictly greater than 0.');
    }

    const item = await MenuItem.create(data);
    return item;
  }

  async updateMenuItem(id, updateData) {
    if (updateData.price !== undefined && updateData.price <= 0) {
      throw new ApiError(400, 'Price must be strictly greater than 0.');
    }

    if (updateData.category) {
      const categoryExists = await MenuCategory.findById(updateData.category);
      if (!categoryExists) {
        throw new ApiError(404, 'Referenced menu category not found.');
      }
    }

    const updatedItem = await MenuItem.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    })
      .populate('category', 'name displayOrder')
      .populate('restaurant', 'name slug');

    if (!updatedItem) {
      throw new ApiError(404, 'Menu item not found for update.');
    }

    return updatedItem;
  }

  async deleteMenuItem(id) {
    const item = await MenuItem.findByIdAndDelete(id);
    if (!item) {
      throw new ApiError(404, 'Menu item not found.');
    }
    return item;
  }
}

export default new MenuItemService();
