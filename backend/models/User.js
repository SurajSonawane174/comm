// models/User.js
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please provide a valid email address",
      ],
    },
    password: {
      type: String,
      // Password is only required if the user registers locally (no googleId)
      required: [
        function () {
          return !this.googleId;
        },
        "Password is required",
      ],
      minlength: [6, "Password must be at least 6 characters long"],
    },
    googleId: {
      type: String,
      unique: true,
      sparse: true, // Allows multiple users to have a null/undefined googleId without triggering a unique index error
    },
    role: {
      type: String,
      enum: ["client", "admin", "staff"],
      default: "client",
    },
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    profilePic: {
      type: String,
      default: "", // Stores the MongoDB media URL or Google profile picture
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);
// 🔒 Pre-save Hook: Automatically hash password before saving to DB
userSchema.pre("save", async function () {
  // 1. If there is no password, or it hasn't changed, do nothing and move on
  if (!this.password || !this.isModified("password")) {
    return;
  }

  // 2. Hash the password
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// 🔑 Helper Method: Compare entered password with hashed password in DB
userSchema.methods.comparePassword = async function (candidatePassword) {
  // If the user signed up with Google, they won't have a password
  if (!this.password) return false; 
  
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);