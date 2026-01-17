const express = require("express");
const router = express.Router();
const BlogController = require("../controllers/BlogCtrl");
const authMiddleware = require("../middleware/AuthMiddleware");
const { upload, storageFolder } = require('../services/DocumentStoreService')
const uploadMiddleware = upload.single('file');
router.get("/blog-list", authMiddleware, BlogController.getAllBlogsEP);
router.post("/crate-blog", [uploadMiddleware, authMiddleware], BlogController.createBlogEP);
router.put("/edit-blog", [uploadMiddleware, authMiddleware], BlogController.updateBlogEP);
router.delete("/delete-blog", authMiddleware, BlogController.deleteBlogEP);

module.exports = router;
