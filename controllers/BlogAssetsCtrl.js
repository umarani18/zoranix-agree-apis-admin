const BlogAssetsService = require("../services/BlogAssetsService");

class BlogAssetsController{
    async createBlogAssets(req, res) {
        try {
            const userId = req.headers.usr_id;
            const newBlogAsset = await BlogAssetsService.createBlogAsset(req, userId);
            if(!newBlogAsset) {
                return res.status(400).json({ statusCode: 400, message: "File upload failed" });
            }
            return res.status(200).json({ statusCode: 200, message: "Blog asset created successfully", data: newBlogAsset });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }
    }   


    async getAllBlogAssets(req, res) {
        try {
            const userId = req.headers.usr_id;
            const blogAssets = await BlogAssetsService.getAllBlogAssets(req, userId);
            return res.status(200).json({ statusCode: 200, message: "Blog assets fetched successfully", data: blogAssets });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }
    }   


    async deleteBlogAsset(req, res) {
        try {
            const blogAssetsId = req.headers.assets_id;
            const deletedBlogAsset = await BlogAssetsService.deleteBlogAsset(req, blogAssetsId);
            if(deletedBlogAsset && deletedBlogAsset.assets_img) {
                await BlogAssetsService.unlinkFile(deletedBlogAsset.assets_img);
            }
            return res.status(200).json({ statusCode: 200, message: "Blog asset deleted successfully", data: deletedBlogAsset });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }
    }   
}

module.exports = new BlogAssetsController();