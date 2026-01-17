const BlogObj = require("../jsonObjects/mapping/blogObj");
const BlogModel = require("../models/BlogModel");
const fs = require('fs'); 
const path = require('path');

class BlogService {

    static async mapDbToObj(req, blog) {
        const rawValue = blog.blog_img ? `uploads/${blog.blog_img}` : null;
        const fullUrl = 'https://assets.agreeupon.ai';
        
        const blogObj = new BlogObj();  
        blogObj.blogId = blog.blog_id;
        blogObj.usrId = blog.usr_id;
        blogObj.blogTitle = blog.blog_title;
        blogObj.blogSummary = blog.blog_summary;
        blogObj.blogDescp = blog.blog_descp;
        blogObj.imgCaption = blog.img_caption;
        blogObj.blogImgFP = blog.blog_img ? `${fullUrl}/${blog.blog_img}` : null;
        blogObj.blogImg = blog.blog_img;
        blogObj.createdDt = blog.created_dt;
        blogObj.blogStatus = blog.blog_status;
        blogObj.blogSeq = blog.blog_seq;
        blogObj.pageTitle = blog.page_title;
        blogObj.pageKeywords = blog.page_keywords;
        blogObj.pageDescp = blog.page_descp;
        blogObj.blogUrl = blog.blog_url;
        return blogObj;
    }

    static async getAllBlogs(req, userId) {
        const result = await BlogModel.findAll({
            where: { usr_id: userId },
           order: [['blog_id', 'DESC']]
        });
        const mappedBlogs = [];
        for (const blog of result) {
            const mappedBlog = await BlogService.mapDbToObj(req, blog);
            mappedBlogs.push(mappedBlog);
        }
        return mappedBlogs;
    }

    static async createBlog(req, userId) {
        const blogData = req.body;
        const createBlogData = {
            blog_title : blogData.blogTitle,
            blog_descp : blogData.blogDescp,
            blog_summary : blogData.blogSummary,
            blog_img : null,
            blog_status : blogData.blogStatus,
            page_title : blogData.pageTitle,
            page_keywords : blogData.pageKeywords,
            page_descp : blogData.pageDescp,
            blog_url : blogData.blogUrl,
            blog_seq : 1,
            created_dt : new Date(),
        };
        if (req.file && req.file.filename) { 
            console.log('File uploaded successfully:', req.file.filename);
            createBlogData.blog_img = `${req.file.filename}`;
        }
        createBlogData.usr_id = userId;
        const newBlog = await BlogModel.create(createBlogData);
        return BlogService.mapDbToObj(req, newBlog);
    }

    static async updateBlog(req, blogId, userId) {
        const blogData = req.body;
        const updateBlogData = {
            blog_title : blogData.blogTitle,
            blog_descp : blogData.blogDescp,
            blog_summary : blogData.blogSummary,
            // blog_img : null,
            blog_status : blogData.blogStatus,
            page_title : blogData.pageTitle,
            page_keywords : blogData.pageKeywords,
            page_descp : blogData.pageDescp,
            blog_url : blogData.blogUrl,
            blog_seq : 1,
        };
         updateBlogData.usr_id = userId;
         const blog = await BlogModel.findOne({ where: { blog_id: blogId } });
        if (req.file) { 
            console.log('File uploaded successfully:', req.file.filename);
            updateBlogData.blog_img = `${req.file.filename}`;
            if(blog && blog.blog_img) {
                await this.unlinkFile(blog.blog_img);
            }
        }

        await BlogModel.update(updateBlogData, { where: { blog_id: blogId } });
        const updatedBlog = await BlogModel.findOne({ where: { blog_id: blogId } });
        return BlogService.mapDbToObj(req, updatedBlog);
    }

    static async deleteBlog(req, blogId) {
        const blog = await BlogModel.findOne({
            where: { blog_id: blogId }
        });
        if (blog) {
            await BlogModel.destroy({ where: { blog_id: blogId } });
            return blog;
        } else {
            throw new Error("Blog not found");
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

module.exports = BlogService;
