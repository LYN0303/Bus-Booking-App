const router = require("express").Router();
const authMiddleware = require("../middlewares/authMiddleware");
const Booking = require("../models/bookingsModel");
const Bus = require("../models/busModel");
const User = require("../models/usersModel");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const { v4: uuidv4 } = require("uuid");

// book a seat
router.post("/book-seat", authMiddleware, async (req, res) => {
  try {
    const newBooking = new Booking({
      ...req.body,
      user: req.user.userId,
    });

    await newBooking.save();

    const bus = await Bus.findById(req.body.bus);
    bus.seatsBooked = [...bus.seatsBooked, ...req.body.seats];
    await bus.save();

    return res.status(200).send({
      message: "Booking successful",
      data: newBooking,
      success: true,
    });
  } catch (error) {
    return res.status(500).send({
      message: "Booking failed",
      data: error,
      success: false,
    });
  }
});

router.post("/make-payment", authMiddleware, async (req, res) => {
  try {
    const { token, amount } = req.body;

    // STRIPE DÉSACTIVÉ TEMPORAIREMENT
    // Simulation d'un paiement réussi sans appeler Stripe
    
    // const paymentAmount = parseInt(amount);
    // const payment = await stripe.charges.create({
    //   amount: Math.round(amount * 100),
    //   currency: "eur",
    //   source: token.id,
    //   receipt_email: token.email,
    // });

    // Générer un faux ID 
    const fakeTransactionId = `fake_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    return res.status(200).send({
      message: "Payment successful (Stripe disabled)",
      data: { transactionId: fakeTransactionId },
      success: true,
    });
  } catch (error) {
    console.error("PAYMENT ERROR:", error); 
    return res.status(500).send({
      message: "Payment failed",
      data: error.message,
      success: false,
    });
  }
});

// get bookings by user id
router.post("/get-bookings-by-user-id", authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.userId })
      .populate("bus")
      .populate("user");

    return res.status(200).send({
      message: "Bookings fetched successfully",
      data: bookings,
      success: true,
    });
  } catch (error) {
    return res.status(500).send({
      message: "Bookings fetch failed",
      data: error,
      success: false,
    });
  }
});

// get all bookings (admin only)
router.post("/get-all-bookings", authMiddleware, async (req, res) => {
  try {
    const me = await User.findById(req.user.userId);
    if (!me?.isAdmin) {
      return res.status(403).send({
        message: "Admin access required",
        success: false,
        data: null,
      });
    }

    const bookings = await Booking.find().populate("bus").populate("user");
    return res.status(200).send({
      message: "Bookings fetched successfully",
      data: bookings,
      success: true,
    });
  } catch (error) {
    return res.status(500).send({
      message: "Bookings fetch failed",
      data: error,
      success: false,
    });
  }
});

module.exports = router;
