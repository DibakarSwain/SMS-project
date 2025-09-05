const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const schoolController = require("../controllers/schoolController");

// Upload config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads/schoolImages"));
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "_" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// Routes
router.post("/", upload.single("image"), schoolController.addSchool);
router.get("/", schoolController.getSchools);

module.exports = router;
