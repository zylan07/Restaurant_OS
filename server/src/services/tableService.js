import Table from '../models/Table.js';
import Restaurant from '../models/Restaurant.js';
import { TABLE_STATUS } from '../config/constants.js';
import { ApiError } from '../utils/ApiError.js';
import { getIO } from '../socket/socket.js';
import { SOCKET_EVENTS } from '../socket/socketEvents.js';

class TableService {
  async getTables(user = null, query = {}) {
    let actualUser = user;
    let actualQuery = query;

    if (user && !user._id && !user.role && typeof user === 'object') {
      actualQuery = user;
      actualUser = null;
    }

    const { restaurant, status, floor } = actualQuery;
    const filter = {};

    const targetRestaurant = restaurant || (actualUser?.role !== 'Super Admin' ? actualUser?.restaurant : null);
    if (targetRestaurant) filter.restaurant = targetRestaurant;
    if (status) filter.status = status;
    if (floor) filter.floor = { $regex: floor, $options: 'i' };

    const tables = await Table.find(filter)
      .populate('restaurant', 'name slug')
      .populate('currentOrder')
      .sort({ tableNumber: 1 });

    return tables;
  }

  async getTableById(id) {
    const table = await Table.findById(id)
      .populate('restaurant', 'name slug')
      .populate('currentOrder');

    if (!table) {
      throw new ApiError(404, 'Table not found.');
    }
    return table;
  }

  async createTable(data) {
    const restaurantExists = await Restaurant.findById(data.restaurant);
    if (!restaurantExists) {
      throw new ApiError(404, 'Referenced restaurant not found.');
    }

    const existingTable = await Table.findOne({
      restaurant: data.restaurant,
      tableNumber: data.tableNumber.trim(),
    });

    if (existingTable) {
      throw new ApiError(
        400,
        `Table number '${data.tableNumber}' already exists in this restaurant.`
      );
    }

    const table = await Table.create({
      ...data,
      tableNumber: data.tableNumber.trim(),
    });

    return table;
  }

  async updateTable(id, updateData) {
    const table = await Table.findById(id);
    if (!table) {
      throw new ApiError(404, 'Table not found for update.');
    }

    if (updateData.tableNumber && updateData.tableNumber.trim() !== table.tableNumber) {
      const existingTable = await Table.findOne({
        restaurant: table.restaurant,
        tableNumber: updateData.tableNumber.trim(),
        _id: { $ne: id },
      });

      if (existingTable) {
        throw new ApiError(
          400,
          `Table number '${updateData.tableNumber}' already exists in this restaurant.`
        );
      }
      updateData.tableNumber = updateData.tableNumber.trim();
    }

    const updatedTable = await Table.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).populate('restaurant', 'name slug');

    const io = getIO();
    if (io && updateData.status) {
      const statusMap = {
        [TABLE_STATUS.OCCUPIED]: SOCKET_EVENTS.TABLE_OCCUPIED,
        [TABLE_STATUS.AVAILABLE]: SOCKET_EVENTS.TABLE_AVAILABLE,
        [TABLE_STATUS.RESERVED]: SOCKET_EVENTS.TABLE_RESERVED,
      };
      const event = statusMap[updateData.status];
      if (event) {
        io.to(`restaurant:${updatedTable.restaurant._id}`).emit(event, updatedTable);
      }
    }

    return updatedTable;
  }

  async deleteTable(id) {
    const table = await Table.findByIdAndDelete(id);
    if (!table) {
      throw new ApiError(404, 'Table not found.');
    }
    return table;
  }
}

export default new TableService();
