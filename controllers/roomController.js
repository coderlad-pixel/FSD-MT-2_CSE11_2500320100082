const Room = require("../models/Room");
const Booking = require("../models/Booking");
const asyncHandler = require("../utils/asyncHandler");

exports.createRoom = asyncHandler(async (req, res) => {
  const room = await Room.create(req.body);
  res.status(201).json({ message: "Room created", room });
});

exports.getRooms = asyncHandler(async (req, res) => {
  const rooms = await Room.find().sort({ roomNumber: 1 });
  res.json(rooms);
});

exports.getRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) return res.status(404).json({ message: "Room not found" });
  res.json(room);
});

exports.updateRoom = asyncHandler(async (req, res) => {
  const room = await Room.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  if (!room) return res.status(404).json({ message: "Room not found" });
  res.json({ message: "Room updated", room });
});

exports.deleteRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) return res.status(404).json({ message: "Room not found" });

  const hasBookings = await Booking.exists({
    room: room._id,
    bookingStatus: "Booked"
  });
  if (hasBookings) {
    return res.status(409).json({
      message: "Cannot delete a room with active bookings. Cancel its bookings first."
    });
  }

  await room.deleteOne();
  res.json({ message: "Room deleted successfully" });
});
