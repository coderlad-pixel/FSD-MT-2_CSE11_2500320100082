const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: String,
      required: [true, "Room number is required"],
      unique: true,
      trim: true
    },
    roomType: {
      type: String,
      required: [true, "Room type is required"],
      enum: ["Single", "Double", "Deluxe", "Suite"]
    },
    price: {
      type: Number,
      required: [true, "Room price is required"],
      min: [1, "Price must be greater than zero"]
    },
    capacity: {
      type: Number,
      required: [true, "Room capacity is required"],
      min: [1, "Capacity must be at least 1"],
      max: [10, "Capacity cannot exceed 10"]
    },
    status: {
      type: String,
      enum: ["Available", "Occupied", "Maintenance"],
      default: "Available"
    },
    description: {
      type: String,
      trim: true,
      default: ""
    },
    amenities: {
      type: [String],
      default: []
    }
  },
  {
    // Mongoose automatically creates createdAt and updatedAt.
    timestamps: true
  }
);

module.exports = mongoose.model("Room", roomSchema);
