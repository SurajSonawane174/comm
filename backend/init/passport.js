// config/passport.js
const LocalStrategy = require("passport-local").Strategy;
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const bcrypt = require("bcrypt");
const User = require("../models/User");

module.exports = function (passport) {
  // --- 1. LOCAL STRATEGY ---
  passport.use(
    new LocalStrategy({ usernameField: "email" }, async (email, password, done) => {
      try {
        const user = await User.findOne({ email: email.toLowerCase() });
        // Ensure the user didn't previously sign up with Google only
        if (!user || !user.password) {
          return done(null, false, { message: "Invalid credentials or please login with Google." });
        }

        const isMatch = await user.comparePassword(password);
        if (isMatch) return done(null, user);
        return done(null, false, { message: "Password incorrect" });
      } catch (err) {
        return done(err);
      }
    })
  );

  // --- 2. GOOGLE OAUTH STRATEGY ---
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: "/api/auth/google/callback",
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          // Check if user already exists
          let user = await User.findOne({ email: profile.emails[0].value.toLowerCase() });

          if (user) {
            // If they exist but don't have a googleId, link it
            if (!user.googleId) {
              user.googleId = profile.id;
              await user.save();
            }
            return done(null, user);
          }

          // If user doesn't exist, create a new one
          user = await User.create({
            googleId: profile.id,
            name: profile.displayName,
            email: profile.emails[0].value.toLowerCase(),
            profilePic: profile.photos[0].value,
            isVerified: true // Google emails are already verified
          });

          return done(null, user);
        } catch (err) {
          return done(err);
        }
      }
    )
  );

  // --- 3. SESSION SERIALIZATION ---
  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id);
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  });
};