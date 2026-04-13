const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({

    //  Basic Info
    blogTitle: {
        type: String,
        trim: true
    },

    blogSlug: {
        type: String,
        unique: true,
    },

    blogExcerpt: {
        type: String, // short preview text
    },

    blogContent: {
        type: String
    },

    blogAuthor: {
        type: String
    },

    blogCategory: {
        type: String
    },

    blogTags: [
        {
            type: String
        }
    ],

    // Media
    blogImages: [
        {
            type: String
        }
    ],

    blogThumbnail: {
        type: String
    },

    // Status System (Professional)
    blogStatus: {
        type: String,
        enum: ["draft", "published"],
        default: "draft",
        index: true
    },

    // Dates
    publishedAt: {
        type: Date
    },

    draftedAt: {
        type: Date
    },

    //  Analytics
    blogViews: {
        type: Number,
        default: 0
    },

    viewedUsers: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Astrologer"
        }
    ],

    //  SEO Fields
    metaTitle: String,
    metaDescription: String,

}, { timestamps: true });


// Auto-set thumbnail
blogSchema.pre("save", async function () {
    if (!this.blogThumbnail && this.blogImages?.length > 0) {
        this.blogThumbnail = this.blogImages[0];
    }
});




// Set dates automatically
blogSchema.pre("save", async function () {

    if (this.blogStatus === "published" && !this.publishedAt) {
        this.publishedAt = new Date();
    }

    if (this.blogStatus === "draft" && !this.draftedAt) {
        this.draftedAt = new Date();
    }
});



module.exports = mongoose.model("Blog", blogSchema);