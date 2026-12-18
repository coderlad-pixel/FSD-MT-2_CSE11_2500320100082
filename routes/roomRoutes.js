const router = require("express").Router();
const controller = require("../controllers/roomController");

router.route("/")
  .post(controller.createRoom)
  .get(controller.getRooms);

router.route("/:id")
  .get(controller.getRoom)
  .put(controller.updateRoom)
  .delete(controller.deleteRoom);

module.exports = router;
