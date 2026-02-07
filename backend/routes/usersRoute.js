const router = require("express").Router();
const User = require("../models/usersModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middlewares/authMiddleware");

// register
router.post("/register", async (req, res) => {
  try {
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.send({ message: "User already exists", success: false, data: null });
    }

    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const newUser = new User({ ...req.body, password: hashedPassword });
    await newUser.save();

    return res.send({ message: "User created successfully", success: true, data: null });
  } catch (error) {
    return res.send({ message: error.message, success: false, data: null });
  }
});

// login
router.post("/login", async (req, res) => {
  try {
    const userExists = await User.findOne({ email: req.body.email });
    if (!userExists) {
      return res.send({ message: "User does not exist", success: false, data: null });
    }

    if (userExists.isBlocked) {
      return res.send({
        message: "Your account is blocked, please contact admin",
        success: false,
        data: null,
      });
    }

    const passwordMatch = await bcrypt.compare(req.body.password, userExists.password);
    if (!passwordMatch) {
      return res.send({ message: "Incorrect password", success: false, data: null });
    }

    const token = jwt.sign({ userId: userExists._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    return res.send({ message: "User logged in successfully", success: true, data: token });
  } catch (error) {
    return res.send({ message: error.message, success: false, data: null });
  }
});

// get current user (me)
router.post("/get-user-by-id", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    return res.send({ message: "User fetched successfully", success: true, data: user });
  } catch (error) {
    return res.send({ message: error.message, success: false, data: null });
  }
});

// get all users (admin only)
router.post("/get-all-users", authMiddleware, async (req, res) => {
  try {
    const me = await User.findById(req.user.userId);
    if (!me?.isAdmin) {
      return res.status(403).send({ message: "Admin access required", success: false, data: null });
    }

    const users = await User.find({});
    return res.send({ message: "Users fetched successfully", success: true, data: users });
  } catch (error) {
    return res.send({ message: error.message, success: false, data: null });
  }
});

// update user permissions (admin only)
router.post("/update-user-permissions", authMiddleware, async (req, res) => {
  try {
    const me = await User.findById(req.user.userId);
    if (!me?.isAdmin) {
      return res.status(403).send({ message: "Admin access required", success: false, data: null });
    }

    await User.findByIdAndUpdate(req.body._id, req.body);
    return res.send({
      message: "User permissions updated successfully",
      success: true,
      data: null,
    });
  } catch (error) {
    return res.send({ message: error.message, success: false, data: null });
  }
});

module.exports = router;