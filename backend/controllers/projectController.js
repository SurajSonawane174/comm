const mongoose = require("mongoose");
const Project = require("../models/Project");
const User = require("../models/User"); 

// Helper function for consistent error throwing
const createError = (status, message) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

// Fields safe to expose on the public gallery — everything else (claimCode,
// passwordHash, internal status, studio id, etc.) stays server-side.
const PUBLIC_PROJECT_FIELDS =
  "projectId title slug description eventType startDate endDate location coverImage albums films rawDownloadLinks settings.isPublished settings.passwordProtection.isPrivate settings.guestUploads createdAt";

// ---------------------------------------------------------------------------
// STUDIO-SIDE (authenticated, ownership-scoped)
// ---------------------------------------------------------------------------

// POST /api/projects
exports.createProject = async (req, res, next) => {
  try {
    const project = await Project.create({
      ...req.body,
      studio: req.user._id, // Assume req.user is set by auth middleware
    });

    res.status(201).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

// GET /api/projects?page=&limit=&status=&eventType=&search=&sort=
exports.listMyProjects = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const skip = (page - 1) * limit;

    const filter = { studio: req.user._id };
    if (req.query.status) filter.status = req.query.status;
    if (req.query.eventType) filter.eventType = req.query.eventType;
    if (req.query.search) {
      filter.$text = { $search: req.query.search };
    }

    const sortMap = { newest: { startDate: -1 }, oldest: { startDate: 1 }, title: { title: 1 } };
    const sort = sortMap[req.query.sort] || sortMap.newest;

    const [projects, total] = await Promise.all([
      Project.find(filter).sort(sort).skip(skip).limit(limit).lean(),
      Project.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: projects,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasMore: skip + projects.length < total,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/projects/:id (studio dashboard detail view — full document)
exports.getProjectForStudio = async (req, res, next) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, studio: req.user._id });
    if (!project) throw createError(404, "Project not found");
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/projects/:id
exports.updateProject = async (req, res, next) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, studio: req.user._id });
    if (!project) throw createError(404, "Project not found");

    Object.assign(project, req.body);
    await project.save(); 
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/projects/:id (soft delete)
exports.archiveProject = async (req, res, next) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, studio: req.user._id });
    if (!project) throw createError(404, "Project not found");

    project.isDeleted = true;
    project.deletedAt = new Date();
    await project.save({ validateBeforeSave: false });
    res.json({ success: true, message: "Project archived" });
  } catch (error) {
    next(error);
  }
};

// POST /api/projects/:id/restore
exports.restoreProject = async (req, res, next) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, isDeleted: true }).select("+isDeleted +deletedAt");
    
    if (!project) throw createError(404, "Archived project not found");
    if (project.studio.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      throw createError(403, "You do not have access to this project");
    }

    project.isDeleted = false;
    project.deletedAt = undefined;
    await project.save({ validateBeforeSave: false });
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/projects/:id/publish
exports.togglePublish = async (req, res, next) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, studio: req.user._id });
    if (!project) throw createError(404, "Project not found");

    project.settings.isPublished = !project.settings.isPublished;
    await project.save({ validateBeforeSave: false });
    res.json({ success: true, data: { isPublished: project.settings.isPublished } });
  } catch (error) {
    next(error);
  }
};

// POST /api/projects/:id/claim-code/regenerate
exports.regenerateClaimCode = async (req, res, next) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, studio: req.user._id });
    if (!project) throw createError(404, "Project not found");

    project.claimCode = await Project.generateUniqueClaimCode();
    project.claimCodeExpiresAt = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
    await project.save({ validateBeforeSave: false });
    res.json({ success: true, data: { claimCode: project.claimCode } });
  } catch (error) {
    next(error);
  }
};

// ---------------------------------------------------------------------------
// ALBUMS / FILMS / DOWNLOAD LINKS
// ---------------------------------------------------------------------------

exports.addAlbum = async (req, res, next) => {
  try {
    const project = await Project.findOne({ _id: req.params.projectId, studio: req.user._id });
    if (!project) throw createError(404, "Project not found");

    project.albums.push(req.body);
    await project.save();
    res.status(201).json({ success: true, data: project.albums });
  } catch (error) {
    next(error);
  }
};

exports.deleteAlbum = async (req, res, next) => {
  try {
    const project = await Project.findOne({ _id: req.params.projectId, studio: req.user._id });
    if (!project) throw createError(404, "Project not found");

    const album = project.albums.id(req.params.albumId);
    if (!album) throw createError(404, "Album not found");

    album.deleteOne();
    await project.save();
    res.json({ success: true, data: project.albums });
  } catch (error) {
    next(error);
  }
};

exports.addFilm = async (req, res, next) => {
  try {
    const project = await Project.findOne({ _id: req.params.projectId, studio: req.user._id });
    if (!project) throw createError(404, "Project not found");

    project.films.push(req.body);
    await project.save();
    res.status(201).json({ success: true, data: project.films });
  } catch (error) {
    next(error);
  }
};

exports.deleteFilm = async (req, res, next) => {
  try {
    const project = await Project.findOne({ _id: req.params.projectId, studio: req.user._id });
    if (!project) throw createError(404, "Project not found");

    const film = project.films.id(req.params.filmId);
    if (!film) throw createError(404, "Film not found");

    film.deleteOne();
    await project.save();
    res.json({ success: true, data: project.films });
  } catch (error) {
    next(error);
  }
};

exports.addDownloadLink = async (req, res, next) => {
  try {
    const project = await Project.findOne({ _id: req.params.projectId, studio: req.user._id });
    if (!project) throw createError(404, "Project not found");

    project.rawDownloadLinks.push(req.body);
    await project.save();
    res.status(201).json({ success: true, data: project.rawDownloadLinks });
  } catch (error) {
    next(error);
  }
};

// ---------------------------------------------------------------------------
// CLIENT-FACING (claim flow, own gallery list)
// ---------------------------------------------------------------------------

// POST /api/projects/claim   { claimCode }
exports.claimProject = async (req, res, next) => {
  const session = await mongoose.startSession();
  try {
    const { claimCode } = req.body;
    let project;

    await session.withTransaction(async () => {
      project = await Project.findOne({
        claimCode: claimCode.toUpperCase(),
        claimCodeExpiresAt: { $gt: new Date() },
      })
        .select("+claimCode +claimCodeExpiresAt")
        .session(session);

      if (!project) throw createError(404, "Invalid or expired claim code");
      if (project.clientAccount) throw createError(409, "This project has already been claimed");

      project.clientAccount = req.user._id;
      // Optional: Clear the code so it can't be used again
      project.claimCode = undefined;
      project.claimCodeExpiresAt = undefined;

      await project.save({ session });
    });

    res.json({ success: true, data: { projectId: project.projectId, slug: project.slug } });
  } catch (error) {
    next(error);
  } finally {
    session.endSession();
  }
};

// GET /api/projects/my-galleries (client dashboard)
exports.getClientProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({ clientAccount: req.user._id })
      .select(PUBLIC_PROJECT_FIELDS)
      .sort({ startDate: -1 })
      .lean();
    res.json({ success: true, data: projects });
  } catch (error) {
    next(error);
  }
};

// ---------------------------------------------------------------------------
// PUBLIC GALLERY (no auth — slug-based, password-gated via frontend state)
// ---------------------------------------------------------------------------

// GET /api/public/projects/:slug
exports.getPublicProject = async (req, res, next) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug, "settings.isPublished": true })
      .select(PUBLIC_PROJECT_FIELDS);

    if (!project) throw createError(404, "Gallery not found");

    // The frontend will check this boolean and prompt for a password if true
    if (project.settings.passwordProtection.isPrivate) {
       return res.status(200).json({ 
         success: true, 
         requiresPassword: true,
         data: { slug: project.slug, title: project.title } // Minimal data until unlocked
       });
    }

    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

// POST /api/public/projects/:slug/verify-password   { password }
// Stateless verification. Frontend stores the success state locally.
exports.verifyGalleryPassword = async (req, res, next) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug, "settings.isPublished": true })
      .select("+settings.passwordProtection.passwordHash " + PUBLIC_PROJECT_FIELDS);
      
    if (!project) throw createError(404, "Gallery not found");

    const valid = await project.compareGalleryPassword(req.body.password);
    if (!valid) throw createError(401, "Incorrect password");

    const data = project.toObject();
    delete data.settings.passwordProtection.passwordHash;

    res.json({ success: true, message: "Access granted", data });
  } catch (error) {
    next(error);
  }
};