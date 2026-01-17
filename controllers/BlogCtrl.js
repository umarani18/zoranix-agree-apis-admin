const multer = require('multer');

const BlogService = require("../services/BlogService");

class BlogController {
    
    static async getAllBlogsEP(req, res) {
        try {
            const userId = req.headers.usr_id;
            const blogs = await BlogService.getAllBlogs(req, userId);
            return res.status(200).json({ statusCode: 200, message: "Blogs fetched successfully", data: blogs });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }
    }

    static async createBlogEP(req, res) {
        try {
            const userId = req.headers.usr_id;
            const newBlog = await BlogService.createBlog(req, userId);
            return res.status(200).json({ statusCode: 200, message: "Blog created successfully", data: newBlog });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }
    }   

    static async updateBlogEP(req, res) {
        try {
            const userId = req.headers.usr_id;
            const blogId = req.headers.blog_id;
            const updatedBlog = await BlogService.updateBlog(req, blogId, userId);
            return res.status(200).json({ statusCode: 200, message: "Blog updated successfully", data: updatedBlog });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }
    }   

    static async deleteBlogEP(req, res) {
        try {
            const blogId = req.headers.blog_id;
            const deleteBlog = await BlogService.deleteBlog(req, blogId);
            console.log('deleteBlog',deleteBlog);
            if(deleteBlog && deleteBlog.blog_img) {
                await BlogService.unlinkFile(deleteBlog.blog_img);
            }
            return res.status(200).json({ statusCode: 200, message: "Blog deleted successfully" });
        } catch (err) {
            return res.status(500).json({ statusCode: 500, message: err.message, error: err });
        }
    } 
}

module.exports = BlogController;