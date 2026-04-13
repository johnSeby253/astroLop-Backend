const Blog = require('../../Models/admin/blogSchema');
const slugify = require("slugify");

exports.createBlog = async (req, res) => {
    try {
        console.log("ReqBody:", req.body);

        const {
            blogTitle,
            blogSlug,
            blogCategory,
            blogAuthor,
            blogContent,
            blogStatus, // "draft" | "published"
            blogExcerpt,
            metaTitle,
            metaDescription
        } = req.body;

        // Handle tags
        let blogTags = req.body.blogTags;
        if (!Array.isArray(blogTags)) {
            blogTags = blogTags ? [blogTags] : [];
        }

        // Handle images
        let imageUrls = [];
        if (req.files && req.files.length > 0) {
            imageUrls = req.files.map(file => `Uploads/blogs/${file.filename}`);
        }

        //  SLUG LOGIC START
        if (blogSlug) {

            const cleanSlug = slugify(blogSlug, {
                lower: true,
                strict: true
            });

            const existingBlog = await Blog.findOne({ blogSlug: cleanSlug });

            if (existingBlog) {

                //  Already published
                if (existingBlog.blogStatus === "published") {
                    return res.status(400).json({
                        success: false,
                        message: "Blog is already published with this slug"
                    });
                }

                //  Draft → Update & Publish
                if (existingBlog.blogStatus === "draft") {

                    existingBlog.blogTitle = blogTitle || existingBlog.blogTitle;
                    existingBlog.blogCategory = blogCategory || existingBlog.blogCategory;
                    existingBlog.blogAuthor = blogAuthor || existingBlog.blogAuthor;
                    existingBlog.blogContent = blogContent || existingBlog.blogContent;
                    existingBlog.blogExcerpt = blogExcerpt || existingBlog.blogExcerpt;
                    existingBlog.blogTags = blogTags.length ? blogTags : existingBlog.blogTags;

                    if (imageUrls.length > 0) {
                        existingBlog.blogImages = imageUrls;
                    }

                    existingBlog.blogStatus = "published";

                    await existingBlog.save();

                    return res.status(200).json({
                        success: true,
                        message: "Draft blog published successfully",
                        data: existingBlog
                    });
                }
            }

            // If slug provided but not found → assign it manually
            req.body.blogSlug = cleanSlug;
        }
    
        //  Create new blog
        const newBlog = new Blog({
            blogTitle,
            blogSlug: req.body.blogSlug, // optional
            blogCategory,
            blogAuthor,
            blogContent,
            blogStatus: blogStatus || "draft",
            blogExcerpt,
            blogTags,
            blogImages: imageUrls,
            metaTitle,
            metaDescription
        });

        await newBlog.save();

        res.status(201).json({
            success: true,
            message: "Blog created successfully",
            data: newBlog
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};