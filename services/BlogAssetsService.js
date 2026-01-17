const BlogAssetsObj = require("../jsonObjects/mapping/blogAssetsObj");
const BlogAssetsModel = require("../models/BlogAssetsModel");
const fs = require('fs'); 
const path = require('path');

class BlogAssetsService {
    static async mapDbToObj(req, blogAsset) {
        const rawValue = blogAsset.assets_img ? `uploads/${blogAsset.assets_img}` : null;
        const fullUrl = req.protocol + '://' + req.get('host');
        const blogAssetsObj = new BlogAssetsObj();
            blogAssetsObj.blogAssetsId = blogAsset.blog_assets_id;
            blogAssetsObj.assetsImg = rawValue ? `${fullUrl}/${rawValue}` : null;
            blogAssetsObj.createdDt = blogAsset.created_dt;
        return blogAssetsObj
    }

    static async getAllBlogAssets(req, userId) {
        const result = await BlogAssetsModel.findAll({
            where: { usr_id: userId },
           order: [['blog_assets_id', 'DESC']]
        });
        return await Promise.all(result.map(blogAsset => this.mapDbToObj(req, blogAsset)));
    }   

    static async createBlogAsset(req, userId) {
         const createBlogAssetData = {
                assets_img : null,
                created_dt : new Date(),
            };
            if (req.file) { 
                console.log('File uploaded successfully:', req.file.filename);
                createBlogAssetData.assets_img = `${req.file.filename}`;
                createBlogAssetData.usr_id = userId;
            } else{
                return null;
            }

        const newBlogAsset = await BlogAssetsModel.create(createBlogAssetData);
        return this.mapDbToObj(req, newBlogAsset);
    }

    static async deleteBlogAsset(req, blogAssetsId) {
         const blogImage = await BlogAssetsModel.findOne({
            where: { blog_assets_id: blogAssetsId }
        });
        if (blogImage) {
            await BlogAssetsModel.destroy({ where: { blog_assets_id: blogAssetsId } });
            return blogImage;
        } else {
            throw new Error("Blog Asseet not found");
        }
    }

    static async unlinkFile(image_path) {
        const filePath = path.join(process.env.FILESTORAGEFOLDER, image_path);
        fs.unlink(filePath, (err) => {
            if (err) {
                console.error('Error deleting file:', err);
            } else {
                console.log('File deleted successfully');
            }   
        });
    }
    
}

module.exports = BlogAssetsService;