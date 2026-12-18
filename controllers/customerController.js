const Customer = require("../models/Customer");
const Booking = require("../models/Booking");
const asyncHandler = require("../utils/asyncHandler");

exports.createCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.create(req.body);
  res.status(201).json({ message: "Customer created", customer });
});

exports.getCustomers = asyncHandler(async (req, res) => {
  const customers = await Customer.find().sort({ name: 1 });
  res.json(customers);
});

exports.getCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findById(req.params.id);
  if (!customer) return res.status(404).json({ message: "Customer not found" });
  res.json(customer);
});

exports.updateCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  if (!customer) return res.status(404).json({ message: "Customer not found" });
  res.json({ message: "Customer updated", customer });
});

exports.deleteCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findById(req.params.id);
  if (!customer) return res.status(404).json({ message: "Customer not found" });

  const hasBookings = await Booking.exists({
    customer: customer._id,
    bookingStatus: "Booked"
  });
  if (hasBookings) {
    return res.status(409).json({
      message: "Cannot delete a customer with active bookings. Cancel their bookings first."
    });
  }

  await customer.deleteOne();
  res.json({ message: "Customer deleted successfully" });
});
