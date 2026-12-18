const router = require("express").Router();
const controller = require("../controllers/customerController");

router.route("/")
  .post(controller.createCustomer)
  .get(controller.getCustomers);

router.route("/:id")
  .get(controller.getCustomer)
  .put(controller.updateCustomer)
  .delete(controller.deleteCustomer);

module.exports = router;
