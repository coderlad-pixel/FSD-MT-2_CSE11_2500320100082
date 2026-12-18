const express = require("express");
const router = express.Router();

const {
  addRoom,
  getAllRooms,
  getRoomById,
  updateRoom,
  deleteRoom
} = require("../controllers/roomController");

router.post("/", addRoom);
router.get("/", getAllRooms);
router.get("/:id", getRoomById);
router.put("/:id", updateRoom);
router.delete("/:id", deleteRoom);

module.exports = router;
