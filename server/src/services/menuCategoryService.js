import MenuCategory from '../models/MenuCategory.js';
import Restaurant from '../models/Restaurant.js';
import { ApiError } from '../utils/ApiError.js';

class MenuCategoryService {
  async getCategories(query = {}) {
    const { restaurant, isActive } = query;
    const filter = {};

    if (restaurant) filter.restaurant = restaurant;
    if (isActive !== undefined) filter.isActive = isActive === 'true';

    const categories = await MenuCategory.find(filter)
      .populate('restaurant', 'name slug')
      .sort({ displayOrder: 1, name: 1 });

    return categories;
  }

  async getCategoryById(id) {
    const category = await MenuCategory.findById(id).populate('restaurant', 'name slug');
    if (!category) {
      throw new ApiError(404, 'Menu category not found.');
    }
    return category;
  }

  async createCategory(data) {
    const restaurantExists = await Restaurant.findById(data.restaurant);
    if (!restaurantExists) {
      throw new ApiError(404, 'Referenced restaurant not found.');
    }

    const existingName = await MenuCategory.findOne({
      restaurant: data.restaurant,
      name: data.name.trim(),
    });

    if (existingName) {
      throw new ApiError(
        400,
        `Menu category '${data.name}' already exists in this restaurant.`
      );
    }

    const category = await MenuCategory.create({
      ...data,
      name: data.name.trim(),
    });

    return category;
  }

  async updateCategory(id, updateData) {
    const category = await MenuCategory.findById(id);
    if (!category) {
      throw new ApiError(404, 'Menu category not found for update.');
    }

    if (updateData.name && updateData.name.trim() !== category.name) {
      const existingName = await MenuCategory.findOne({
        restaurant: category.restaurant,
        name: updateData.name.trim(),
        _id: { $ne: id },
      });

      if (existingName) {
        throw new ApiError(
          400,
          `Menu category '${updateData.name}' already exists in this restaurant.`
        );
      }
      updateData.name = updateData.name.trim();
    }

    const updatedCategory = await MenuCategory.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).populate('restaurant', 'name slug');

    return updatedCategory;
  }

  async deleteCategory(id) {
    const category = await MenuCategory.findByIdAndDelete(id);
    if (!category) {
      throw new ApiError(404, 'Menu category not found.');
    }
    return category;
  }
}

export default new MenuCategoryService();
