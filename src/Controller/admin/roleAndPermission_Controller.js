const Roles = require('../../Models/admin/roleSchema');

exports.create_admin_roles = async (req, res) => {
    try {
        const role = await Roles.create(req.body);

        res.status(201).json({
            success: true,
            data: role
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

exports.getAdminRoles = async (req, res) => {
    try {
        const roles = await Roles.find();

        const formattedRoles = roles.map(role => ({
            _id: role._id,
            label: role.role_label,
            name: role.role_name,
            permissions: role.role_permissions.map(p => ({
                key: p.permission_name,
                enabled: p.permission
            }))
        }));

        return res.status(200).json({
            success: true,
            data: formattedRoles
        });

    } catch (err) {
        console.error("Error at getting Role & permission Details:::", err);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch roles"
        });
    }
};

exports.editRoleAndPermissions = async (req, res) => {
    console.log("Reqbody", req.body);

    const { _id, role_name, role_label, permissions } = req.body;
    try {
        const updatedPermissions = permissions?.map(p => ({
            permission_name: p.key,
            permission: p.enabled
        })) || [];

        const updatedRole = await Roles.findByIdAndUpdate(
            _id,
            {
                ...(role_name && { role_name }),
                ...(role_label && { role_label }),
                ...(permissions && { role_permissions: updatedPermissions })
            },
            { new: true } // return the updated document
        );
        if (!updatedRole) {
            return res.status(404).json({
                success: false,
                message: 'Role not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: "Role updated successfully!"
        });


    } catch (err) {
        console.error('Error at updating Role & permissions--->>', err);
        res.status(500).json({
            success: false,
            message: 'Failed to update role'
        });
    }
}

exports.getRoleandPermissionsById = async (req, res) => {
    console.log("ReqB", req.body);

    try {
        const { _id } = req.query;

        if (!_id) {
            return res.status(400).json({
                success: false,
                message: "Role ID is required"
            });
        }

        const role = await Roles.findById(_id);

        if (!role) {
            return res.status(404).json({
                success: false,
                message: "Role not found"
            });
        }

        const formattedRole = {
            _id: role._id,
            label: role.role_label,
            name: role.role_name,
            permissions: role.role_permissions.map(p => ({
                key: p.permission_name,
                enabled: p.permission
            }))
        };

        return res.status(200).json({
            success: true,
            data: formattedRole
        });
    } catch (err) {
        console.error("Error at getting Role & permission Details Byid:::", err);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch roles and Permissions"
        });
    }
}