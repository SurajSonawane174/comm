const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const cors = require("cors");
const session = require("express-session"); // ✅ Added
const MongoStore = require("connect-mongo"); // ✅ FIXED: Removed (session) and the extra semicolon
const passport = require("passport"); // ✅ Added
require('dotenv').config();

const connectdb = require('./init/connect');
connectdb();

const authRoutes = require('./routes/auth');

// ✅ Load Passport Config
require('./init/passport')(passport);

const app = express();
const port = process.env.PORT || 8080;

app.use(cors({ origin: 'http://localhost:5173', credentials: true })); 
app.use(express.urlencoded({ extended: true })); 
app.use(express.json()); 
app.use(express.static("public"));

// ✅ Express Session Middleware
app.use(session({
  secret: process.env.SESSION_SECRET || "aarambh_super_secret_key",
  resave: false,
  saveUninitialized: false,
//   store: MongoStore.create({ mongoUrl: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/aarambh-studio' }),
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7 // 1 week
  }
}));

// ✅ Passport Middleware
app.use(passport.initialize());
app.use(passport.session());
app.use('/api/auth', authRoutes);

app.listen(port, () => {
    console.log(`✅ Server running on port: ${port}`);
});