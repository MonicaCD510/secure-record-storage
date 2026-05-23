const router = require("express").Router();

console.log("USER ROUTES FILE LOADED");

const User = require("../../models/User.js");
const { signToken } = require("../../utils/auth");

// register user
router.post("/register", async (req, res) => {
  try {
    const user = await User.create(req.body);

    const token = signToken(user);

    res.status(201).json({ token, user });
  } catch (err) {
    console.log("REGISTER ERROR:", err);

    res.status(400).json({
      message: err.message,
    });
  }
});

// login user
router.post("/login", async (req, res) => {
  try {
    const user = await User.findOne({
      email: req.body.email,
    });

    if (!user) {
      return res.status(400).json({
        message: "Can't find this user",
      });
    }

    const correctPw = await user.isCorrectPassword(
      req.body.password
    );

    if (!correctPw) {
      return res.status(400).json({
        message: "Wrong password!",
      });
    }

    const token = signToken(user);

    res.json({ token, user });
  } catch (err) {
    console.log("LOGIN ERROR:", err);

    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;