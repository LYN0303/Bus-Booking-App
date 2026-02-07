const router = require("express").Router();

router.use("/users", require("./usersRoute"));
router.use("/buses", require("./busesRoute"));
router.use("/bookings", require("./bookingsRoute"));

module.exports = router;