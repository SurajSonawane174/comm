const express = require("express");
const router = express.Router();

// Import controllers
const {
  // Studio-Side (Admin)
  createProject,
  listMyProjects,
  getProjectForStudio,
  updateProject,
  archiveProject,
  restoreProject,
  togglePublish,
  regenerateClaimCode,
  
  // Sub-documents
  addAlbum,
  deleteAlbum,
  addFilm,
  deleteFilm,
  addDownloadLink,
  
  // Client-Facing
  claimProject,
  getClientProjects,
  
  // Public
  getPublicProject,
  verifyGalleryPassword
} = require("../controllers/projectController");

// Import your authentication middleware (adjust path as needed)
// protect: Verifies the user is logged in (has valid session/token)
// authorize: Checks if the logged-in user has specific roles (e.g., 'admin', 'staff')
const { protect, authorize } = require("../middleware/auth"); 

// ===========================================================================
// 1. PUBLIC ROUTES (No login required - Guest access)
// ===========================================================================
// Note: We use a specific /public prefix to avoid conflicts with /:id routes
router.get("/public/:slug", getPublicProject);
router.post("/public/:slug/verify-password", verifyGalleryPassword);


// ===========================================================================
// 2. CLIENT ROUTES (Requires generic user login)
// ===========================================================================
// Routes for couples logging into their dashboard
router.post("/claim", protect, claimProject);
router.get("/my-galleries", protect, getClientProjects);


// ===========================================================================
// 3. STUDIO / ADMIN ROUTES (Requires 'admin' or 'staff' role)
// ===========================================================================
// Apply both protect and authorize middlewares to all routes below this line
router.use(protect);
router.use(authorize("admin", "staff"));

// Core Project CRUD
router.route("/")
  .post(createProject)
  .get(listMyProjects);

router.route("/:id")
  .get(getProjectForStudio)
  .patch(updateProject)
  .delete(archiveProject); // Soft delete

// Project State Management
router.post("/:id/restore", restoreProject);
router.patch("/:id/publish", togglePublish);
router.post("/:id/claim-code/regenerate", regenerateClaimCode);

// Sub-document Management: Albums
router.post("/:projectId/albums", addAlbum);
router.delete("/:projectId/albums/:albumId", deleteAlbum);

// Sub-document Management: Films
router.post("/:projectId/films", addFilm);
router.delete("/:projectId/films/:filmId", deleteFilm);

// Sub-document Management: Download Links
router.post("/:projectId/downloads", addDownloadLink);

module.exports = router;