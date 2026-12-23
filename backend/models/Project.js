// models/Project.js
const mongoose = require("mongoose");
const crypto = require("crypto");

const projectSchema = new mongoose.Schema(
  {
    // 1. PROJECT METADATA
    title: {
      type: String,
      required: [true, "Project title is required (e.g., Rohan & Sneha Wedding)"],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      trim: true,
      default: "Welcome to our beautiful memories.",
    },

    // 2. SMART CLIENT LINKING
    clientDetails: {
      name: { type: String, required: [true, "Primary client name is required"] },
      partnerName: { type: String, default: "" }, // E.g., "Sneha"
      email: { type: String, lowercase: true, trim: true, default: "" },
      phone: { type: String, trim: true, default: "" },
    },
    clientAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null, // Links automatically when they sign up with the claim code
    },
    claimCode: {
      type: String,
      unique: true,
    },

    // 3. EVENT LOGISTICS
    eventType: {
      type: String,
      enum: ["Wedding", "Engagement", "Pre-Wedding", "Birthday", "Maternity", "Corporate", "Other"],
      required: true,
    },
    // Using startDate and endDate handles multi-day Indian weddings perfectly
    startDate: { type: Date, required: true },
    endDate: { type: Date }, 
    location: { type: String, trim: true, default: "" },

    // 4. THE DELIVERABLES (What the client sees on their dashboard)
    coverImage: {
      type: String,
      required: [true, "Cover image is required for the gallery landing page"],
    },
    // Sub-albums (e.g., Haldi, Sangeet, Reception). 
    // Actual photos will reference this Project and the specific Album ID.
    albums: [
      {
        title: { type: String, required: true }, // e.g., "Haldi Ceremony"
        coverImage: { type: String },
        date: { type: Date },
      }
    ],
    // Ties perfectly into your "Cinematic Films" React component!
    films: [
      {
        title: { type: String }, // e.g., "The Sharma Royale - Highlight Film"
        videoUrl: { type: String }, // YouTube or Vimeo URL
        thumbnailUrl: { type: String },
      }
    ],
    // Links to Google Drive or AWS S3 ZIP files for bulk downloading
    rawDownloadLinks: [
      {
        label: { type: String }, // e.g., "Download All High-Res Photos (ZIP)"
        url: { type: String },
      }
    ],

    // 5. PROJECT STATUS & CONFIGURATION
    status: {
      type: String,
      enum: ["Lead", "Booked", "Shooting", "Editing", "Review", "Delivered", "Archived"],
      default: "Booked",
    },
    settings: {
      isPublished: { type: Boolean, default: false }, // Hides project from public portfolio if false
      passwordProtection: {
        isPrivate: { type: Boolean, default: false },
        password: { type: String, default: "" }, // Guest PIN to access the gallery
      },
      guestUploads: {
        isEnabled: { type: Boolean, default: true }, // The QR Code Upload feature
        autoApprove: { type: Boolean, default: false }, // If false, admin must approve guest photos before they show on the live feed
      },
      qrCodeUrl: { 
        type: String, 
        default: "" // Store the generated AWS/Cloudinary link to the QR code image
      }
    }
  },
  {
    timestamps: true,
  }
);

// 🔒 Pre-save Hooks
projectSchema.pre("save", function (next) {
  // 1. Generate Slug
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  }

  // 2. Generate Claim Code (Only on first creation)
  if (!this.claimCode) {
    this.claimCode = crypto.randomBytes(4).toString("hex").toUpperCase(); // e.g., "A4F8B2C1"
  }

  // 3. Fallback for endDate
  if (this.startDate && !this.endDate) {
    this.endDate = this.startDate;
  }

  next();
});

module.exports = mongoose.model("Project", projectSchema);