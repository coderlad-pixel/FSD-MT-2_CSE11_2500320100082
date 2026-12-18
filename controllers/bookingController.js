const Booking = require("../models/Booking");
const Room = require("../models/Room");
const Customer = require("../models/Customer");
const asyncHandler = require("../utils/asyncHandler");
const validateBooking = require("../utils/bookingValidation");

exports.createBooking = asyncHandler(async (req, res) => {
  const { customer, room, checkIn, checkOut } = req.body;

  const customerExists = await Customer.findById(customer);
  if (!customerExists) return res.status(404).json({ message: "Customer not found" });

  const roomExists = await Room.findById(room);
  if (!roomExists) return res.status(404).json({ message: "Room not found" });

  if (roomExists.status !== "Available") {
    return res.status(409).json({ message: "Room is under maintenance and cannot be booked" });
  }

  const { nights } = await validateBooking({ roomId: room, checkIn, checkOut });
  const totalAmount = nights * roomExists.pricePerNight;

  const booking = await Booking.create({
    customer, room, checkIn, checkOut, totalAmount
  });

  const populated = await booking.populate("customer room");
  res.status(201).json({ message: "Booking created successfully", booking: populated });
});

exports.getBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find()
    .populate("customer", "name email phone")
    .populate("room", "roomNumber roomType pricePerNight")
    .sort({ createdAt: -1 });
  res.json(bookings);
});

exports.getBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate("customer room");
  if (!booking) return res.status(404).json({ message: "Booking not found" });
  res.json(booking);
});

exports.updateBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });
  if (booking.bookingStatus !== "Booked") {
    return res.status(409).json({ message: "Only active bookings can be updated" });
  }

  const customerId = req.body.customer || booking.customer.toString();
  const roomId = req.body.room || booking.room.toString();
  const checkIn = req.body.checkIn || booking.checkIn;
  const checkOut = req.body.checkOut || booking.checkOut;

  const customerExists = await Customer.findById(customerId);
  if (!customerExists) return res.status(404).json({ message: "Customer not found" });

  const roomExists = await Room.findById(roomId);
  if (!roomExists) return res.status(404).json({ message: "Room not found" });
  if (roomExists.status !== "Available") {
    return res.status(409).json({ message: "Room is under maintenance and cannot be booked" });
  }

  const { nights } = await validateBooking({
    roomId, checkIn, checkOut, excludeBookingId: booking._id
  });

  booking.customer = customerId;
  booking.room = roomId;
  booking.checkIn = checkIn;
  booking.checkOut = checkOut;
  booking.totalAmount = nights * roomExists.pricePerNight;

  await booking.save();
  await booking.populate("customer room");
  res.json({ message: "Booking updated", booking });
});

exports.cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });
  if (booking.bookingStatus === "Cancelled") {
    return res.status(400).json({ message: "Booking is already cancelled" });
  }

  booking.bookingStatus = "Cancelled";
  await booking.save();
  res.json({ message: "Booking cancelled", booking });
});

exports.deleteBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findByIdAndDelete(req.params.id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });
  res.json({ message: "Booking deleted successfully" });
});
