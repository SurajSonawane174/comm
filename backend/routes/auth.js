const express = require("express");
const passport = require("passport");
const User = require("../models/User");
const router = express.Router();

// ==========================================
// 🟠 LOCAL STRATEGY ROUTES (Email & Password)
// ==========================================

// 1. REGISTER
router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ error: "Email is already in use" });
    }

    // Create the new user (Password is automatically hashed by the pre-save hook in User.js)
    const newUser = await User.create({
      name,
      email,
      password,
      phone
    });

    // Automatically log the user in after registration
    req.logIn(newUser, (err) => {
      if (err) return next(err);
      
      // Remove password from the response object for security
      const userObj = newUser.toObject();
      delete userObj.password;
      
      return res.status(201).json({ message: "Registration successful", user: userObj });
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ error: "Server error during registration" });
  }
});

// 2. LOGIN
router.post("/login", (req, res, next) => {
  // We use a custom callback for passport to send JSON instead of redirects
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    
    // If login fails (wrong email/password), send the error message
    if (!user) {
      return res.status(401).json({ error: info.message });
    }

    // Establish the session
    req.logIn(user, (err) => {
      if (err) return next(err);
      
      const userObj = user.toObject();
      delete userObj.password;
      
      return res.status(200).json({ message: "Login successful", user: userObj });
    });
  })(req, res, next);
});

// 3. LOGOUT
router.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    // Destroy the session in the database
    req.session.destroy(() => {
      res.clearCookie("connect.sid"); // connect.sid is the default express-session cookie name
      return res.status(200).json({ message: "Logged out successfully" });
    });
  });
});

// 4. GET CURRENT USER (Helpful for React to check if someone is logged in on page refresh)
router.get("/me", (req, res) => {
  if (req.isAuthenticated()) {
    const userObj = req.user.toObject();
    delete userObj.password;
    return res.status(200).json({ user: userObj });
  } else {
    return res.status(401).json({ user: null, message: "Not authenticated" });
  }
});

// ==========================================
// 🔵 GOOGLE OAUTH ROUTES
// ==========================================

// Trigger the Google Login screen
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

// Google Callback
router.get(
  "/google/callback",
  passport.authenticate("google", { 
    failureRedirect: "http://localhost:5173/login?error=GoogleAuthFailed" 
  }),
  (req, res) => {
    // Successful authentication, redirect back to your React frontend dashboard
    res.redirect("http://localhost:5173/profile"); 
  }
);

module.exports = router;