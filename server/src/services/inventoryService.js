import InventoryItem from '../models/InventoryItem.js';
import Restaurant from '../models/Restaurant.js';
import { INVENTORY_STATUS } from '../config/constants.js';
import { ApiError } from '../utils/ApiError.js';
import notificationService from './notificationService.js';
import { getIO } from '../socket/socket.js';
import { SOCKET_EVENTS } from '../socket/socketEvents.js';

class InventoryService {
  calculateStatus(quantity, minimumStock) {
    if (quantity === 0) return INVENTORY_STATUS.OUT_OF_STOCK;
    if (quantity <= minimumStock) return INVENTORY_STATUS.LOW_STOCK;
    return INVENTORY_STATUS.AVAILABLE;
  }

  async checkAndNotifyLowStock(inventoryItem) {
    const io = getIO();

    if (inventoryItem.currentStatus === INVENTORY_STATUS.LOW_STOCK) {
      if (io) {
        io.to(`restaurant:${inventoryItem.restaurant}`).emit(
          SOCKET_EVENTS.INVENTORY_LOW_STOCK,
          inventoryItem
        );
        io.to('role:kitchen').emit(SOCKET_EVENTS.INVENTORY_LOW_STOCK, inventoryItem);
      }

      await notificationService.createNotification({
        restaurant: inventoryItem.restaurant,
        title: `Inventory Warning: ${inventoryItem.ingredientName}`,
        message: `Stock for '${inventoryItem.ingredientName}' is LOW (${inventoryItem.quantity} ${inventoryItem.unit} remaining).`,
        type: 'KITCHEN_ALERT',
      });
    } else if (inventoryItem.currentStatus === INVENTORY_STATUS.OUT_OF_STOCK) {
      if (io) {
        io.to(`restaurant:${inventoryItem.restaurant}`).emit(
          SOCKET_EVENTS.INVENTORY_OUT_OF_STOCK,
          inventoryItem
        );
        io.to('role:kitchen').emit(SOCKET_EVENTS.INVENTORY_OUT_OF_STOCK, inventoryItem);
      }

      await notificationService.createNotification({
        restaurant: inventoryItem.restaurant,
        title: `Inventory Alert: ${inventoryItem.ingredientName} OUT OF STOCK`,
        message: `Stock for '${inventoryItem.ingredientName}' is completely OUT OF STOCK (0 ${inventoryItem.unit}).`,
        type: 'KITCHEN_ALERT',
      });
    }
  }

  async getItems(user = null, query = {}) {
    // Handle overload signature getItems(query) when user is omitted
    let actualUser = user;
    let actualQuery = query;

    if (user && !user._id && !user.role && typeof user === 'object') {
      actualQuery = user;
      actualUser = null;
    }

    const { restaurant, currentStatus, search } = actualQuery;
    const filter = {};

    const targetRestaurant = restaurant || (actualUser?.role !== 'Super Admin' ? actualUser?.restaurant : null);
    if (targetRestaurant) filter.restaurant = targetRestaurant;
    if (currentStatus) filter.currentStatus = currentStatus;
    if (search) filter.ingredientName = { $regex: search, $options: 'i' };

    const items = await InventoryItem.find(filter)
      .populate('restaurant', 'name slug')
      .sort({ ingredientName: 1 });

    return items;
  }

  async getItemById(id) {
    const item = await InventoryItem.findById(id).populate('restaurant', 'name slug');
    if (!item) {
      throw new ApiError(404, 'Inventory item not found.');
    }
    return item;
  }

  async createItem(data) {
    const restaurantExists = await Restaurant.findById(data.restaurant);
    if (!restaurantExists) {
      throw new ApiError(404, 'Referenced restaurant not found.');
    }

    const existingName = await InventoryItem.findOne({
      restaurant: data.restaurant,
      ingredientName: data.ingredientName.trim(),
    });

    if (existingName) {
      throw new ApiError(
        400,
        `Ingredient '${data.ingredientName}' already exists in this restaurant inventory.`
      );
    }

    const calculatedStatus = this.calculateStatus(data.quantity, data.minimumStock);

    const item = await InventoryItem.create({
      ...data,
      ingredientName: data.ingredientName.trim(),
      currentStatus: calculatedStatus,
    });

    await this.checkAndNotifyLowStock(item);
    return item;
  }

  async updateItem(id, updateData) {
    const item = await InventoryItem.findById(id);
    if (!item) {
      throw new ApiError(404, 'Inventory item not found for update.');
    }

    if (updateData.ingredientName && updateData.ingredientName.trim() !== item.ingredientName) {
      const existingName = await InventoryItem.findOne({
        restaurant: item.restaurant,
        ingredientName: updateData.ingredientName.trim(),
        _id: { $ne: id },
      });

      if (existingName) {
        throw new ApiError(
          400,
          `Ingredient '${updateData.ingredientName}' already exists in this restaurant inventory.`
        );
      }
      updateData.ingredientName = updateData.ingredientName.trim();
    }

    const newQuantity = updateData.quantity !== undefined ? updateData.quantity : item.quantity;
    const newMinStock = updateData.minimumStock !== undefined ? updateData.minimumStock : item.minimumStock;
    updateData.currentStatus = this.calculateStatus(newQuantity, newMinStock);

    const updatedItem = await InventoryItem.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).populate('restaurant', 'name slug');

    await this.checkAndNotifyLowStock(updatedItem);
    return updatedItem;
  }

  async deleteItem(id) {
    const item = await InventoryItem.findByIdAndDelete(id);
    if (!item) {
      throw new ApiError(404, 'Inventory item not found.');
    }
    return item;
  }
}

export default new InventoryService();
