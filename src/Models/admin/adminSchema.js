const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: true
    },
    second_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    dob: {
        type: Date
    },
    phone_number: {
        type: String
    },
    gender: {
        type: String
    },
    role: {
        type: String
    },
    designation: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "astro_admin_roles"
    },
    admin_password: {
        type: String,
        required: true
    },
    admin_profile_pic: {
        type: String,
        default: ""
    },
    refreshTokens: [{
        token: String,
        createdAt: {
            type: Date,
            default: Date.now
        }
    }]
})
const admin = mongoose.model('admin', adminSchema);
module.exports = admin;
