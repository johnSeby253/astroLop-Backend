const multer = require('multer');
const path = require("path");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Check which field the file belongs to
        if (file.fieldname === "certificates") {
            cb(null, "src/Uploads/certificates"); // Certificates folder
        } else if (file.fieldname === "admin_profile_pic" || file.fieldname === "astrologer_profile_pic") {
            cb(null, "src/Uploads/profile_pics"); // Profile pics folder
        } if (file.fieldname === "blogImages") {
            cb(null, "src/Uploads/blogs"); 
        } else {
            cb(null, "src/Uploads/others"); // Default folder
        }
    },

    filename: function (req, file, cb) {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        "image/png",
        "image/jpg",
        "image/jpeg",
        "image/webp"
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only jpg, png, jpeg, webp files allowed"), false);
    }
};

const multerConfig = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

module.exports = multerConfig;