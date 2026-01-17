const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/AuthMiddleware");
const { upload, storageFolder } = require('../services/DocumentStoreService');
const BlogAssetsController = require("../controllers/BlogAssetsCtrl");
const uploadMiddleware = upload.single('file');
router.get("/blog-assets-list", authMiddleware, BlogAssetsController.getAllBlogAssets);
router.post("/crate-blog-assets", [uploadMiddleware, authMiddleware], BlogAssetsController.createBlogAssets);
router.delete("/delete-blog-assets", authMiddleware, BlogAssetsController.deleteBlogAsset);

module.exports = router;