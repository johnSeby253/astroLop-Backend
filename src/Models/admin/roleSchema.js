const mongoose = require("mongoose");

const rolePermissionSchema = new mongoose.Schema({
    permission_label: {
        type: String,
        required: true
    },
    permission_name: {
        type: String,
        required: true
    },
    permission: {
        type: Boolean,
        default: false
    }
});

const astroAdminRoleSchema = new mongoose.Schema({
    role_name: {
        type: String,
        required: true,
        unique: true
    },
    role_label: {
        type: String,
        required: true
    },
    role_permissions: [rolePermissionSchema]
}, { timestamps: true });


const roles = mongoose.model("astro_admin_roles", astroAdminRoleSchema);
module.exports = roles;