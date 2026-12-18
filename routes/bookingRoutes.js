const router = require("express").Router();
const controller = require("../controllers/bookingController");

router.route("/")
  .post(controller.createBooking)
  .get(controller.getBookings);

router.get("/:id", controller.getBooking);
router.put("/:id", controller.updateBooking);
router.patch("/:id/cancel", controller.cancelBooking);
router.delete("/:id", controller.deleteBooking);

module.exports = router;
