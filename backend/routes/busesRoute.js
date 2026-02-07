const router = require("express").Router();
const Bus = require("../models/busModel");
const User = require("../models/usersModel");
const authMiddleware = require("../middlewares/authMiddleware");

// add bus (admin only)
router.post("/add-bus", authMiddleware, async (req, res) => {
  try {
    const me = await User.findById(req.user.userId);
    if (!me?.isAdmin) {
      return res.status(403).send({ success: false, message: "Admin access required" });
    }

    const existingBus = await Bus.findOne({ number: req.body.number });
    if (existingBus) {
      return res.status(200).send({ success: false, message: "Bus already exists" });
    }

    const newBus = new Bus(req.body);
    await newBus.save();

    return res.status(200).send({ success: true, message: "Bus added successfully" });
  } catch (error) {
    return res.status(500).send({ success: false, message: error.message });
  }
});

// update bus (admin only)
router.post("/update-bus", authMiddleware, async (req, res) => {
  try {
    const me = await User.findById(req.user.userId);
    if (!me?.isAdmin) {
      return res.status(403).send({ success: false, message: "Admin access required" });
    }

    await Bus.findByIdAndUpdate(req.body._id, req.body);
    return res.status(200).send({ success: true, message: "Bus updated successfully" });
  } catch (error) {
    return res.status(500).send({ success: false, message: error.message });
  }
});

// delete bus (admin only)
router.post("/delete-bus", authMiddleware, async (req, res) => {
  try {
    const me = await User.findById(req.user.userId);
    if (!me?.isAdmin) {
      return res.status(403).send({ success: false, message: "Admin access required" });
    }

    await Bus.findByIdAndDelete(req.body._id);
    return res.status(200).send({ success: true, message: "Bus deleted successfully" });
  } catch (error) {
    return res.status(500).send({ success: false, message: error.message });
  }
});

// get all buses (authenticated)
router.post("/get-all-buses", authMiddleware, async (req, res) => {
  try {
    const buses = await Bus.find(req.body);
    return res.status(200).send({
      success: true,
      message: "Buses fetched successfully",
      data: buses,
    });
  } catch (error) {
    return res.status(500).send({ success: false, message: error.message });
  }
});

// get bus by id (authenticated)
router.post("/get-bus-by-id", authMiddleware, async (req, res) => {
  try {
    const bus = await Bus.findById(req.body._id);
    return res.status(200).send({
      success: true,
      message: "Bus fetched successfully",
      data: bus,
    });
  } catch (error) {
    return res.status(500).send({ success: false, message: error.message });
  }
});

module.exports = router;