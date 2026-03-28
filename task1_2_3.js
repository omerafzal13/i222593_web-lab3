const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

// ====== CONFIG ======
const JWT_SECRET = "mysecretkey";

// ====== DB CONNECT ======
mongoose.connect("mongodb://127.0.0.1:27017/fitness_app");

// ====== USER SCHEMA ======
const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  role: String,
  resetToken: String,
  resetTokenExpiry: Date
});

const User = mongoose.model("User", userSchema);



// ====== AUTH MIDDLEWARE ======
const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) {
    return res.json({ message: "No token provided" });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.json({ message: "Invalid token" });
  }
};

// ====== ADMIN MIDDLEWARE ======
const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.json({ message: "Access forbidden: Admins only" });
  }
  next();
};



// ====== REGISTER ROUTE ======
app.post("/api/auth/register", async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role
    });

    await newUser.save();

    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.json({ message: "Error registering user" });
  }
});

// ====== LOGIN ROUTE ======
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
        role: user.role
      },
      JWT_SECRET
    );

    res.json({
      message: "Login successful",
      token: token
    });
  } catch (err) {
    res.json({ message: "Error logging in" });
  }
});



// ====== FORGOT PASSWORD ======
app.post("/api/auth/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ message: "User not found" });
    }

    const token = jwt.sign(
      { id: user._id },
      JWT_SECRET,
      { expiresIn: "10m" }
    );

    user.resetToken = token;
    user.resetTokenExpiry = Date.now() + 10 * 60 * 1000;

    await user.save();

    res.json({ message: "Reset token generated", token: token });
  } catch (err) {
    res.json({ message: "Error generating reset token" });
  }
});



// ====== RESET PASSWORD ======
app.post("/api/auth/reset-password/:token", async (req, res) => {
  try {
    const { token } = req.params;
    const { newPassword } = req.body;

    const user = await User.findOne({ resetToken: token });

    if (!user) {
      return res.json({ message: "Invalid token" });
    }

    if (user.resetTokenExpiry < Date.now()) {
      return res.json({ message: "Token expired" });
    }

    jwt.verify(token, JWT_SECRET);

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.resetToken = null;
    user.resetTokenExpiry = null;

    await user.save();

    res.json({ message: "Password reset successful" });
  } catch (err) {
    res.json({ message: "Error resetting password" });
  }
});



// ====== ADMIN ROUTE ======
app.get("/api/content/admin", authMiddleware, adminOnly, (req, res) => {
  res.json({
    message: "Welcome to the content management panel!"
  });
});



// ====== START SERVER ======
app.listen(3000, () => {
  console.log("Server running on port 3000");
});