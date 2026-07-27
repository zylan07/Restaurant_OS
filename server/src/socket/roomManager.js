/**
 * Socket.IO Room Manager Helper
 * Manages tenant, role, and user-specific rooms
 */
export const joinUserRooms = (socket) => {
  const user = socket.user;
  if (!user) return;

  const roomsJoined = [];

  // 1. Personal User Room
  const userRoom = `user:${user._id}`;
  socket.join(userRoom);
  roomsJoined.push(userRoom);

  // 2. Role-Based Room
  const roleSlug = user.role.toLowerCase().replace(/\s+/g, '-');
  const roleRoom = `role:${roleSlug}`;
  socket.join(roleRoom);
  roomsJoined.push(roleRoom);

  // 3. Restaurant Tenant Room (if assigned)
  if (user.restaurant) {
    const restaurantRoom = `restaurant:${user.restaurant}`;
    socket.join(restaurantRoom);
    roomsJoined.push(restaurantRoom);
  }

  console.log(
    `[Socket RoomManager] User '${user.name}' (${user.role}) joined rooms: ${roomsJoined.join(', ')}`
  );
};
