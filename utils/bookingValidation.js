const Booking = require("../models/Booking");

async function validateBooking({ roomId, checkIn, checkOut, excludeBookingId }) {
  const start = new Date(checkIn);
  const end = new Date(checkOut);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    const error = new Error("Valid check-in and check-out dates are required");
    error.statusCode = 400;
    throw error;
  }

  if (end <= start) {
    const error = new Error("Check-out must be later than check-in");
    error.statusCode = 400;
    throw error;
  }

  // Two bookings overlap when existing check-in < requested check-out
  // AND existing check-out > requested check-in.
  const overlapQuery = {
    room: roomId,
    bookingStatus: "Booked",
    checkIn: { $lt: end },
    checkOut: { $gt: start }
  };

  if (excludeBookingId) overlapQuery._id = { $ne: excludeBookingId };

  const conflict = await Booking.findOne(overlapQuery);
  if (conflict) {
    const error = new Error("This room is already booked for the selected dates");
    error.statusCode = 409;
    throw error;
  }

  return {
    nights: Math.ceil((end - start) / (1000 * 60 * 60 * 24))
  };
}

module.exports = validateBooking;
