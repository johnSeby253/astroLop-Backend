const { generateAccessToken, generateRefreshToken } = require('../../Middlewares/jwtMiddleware');
const admin = require('../../Models/admin/adminSchema');
const jwt = require('jsonwebtoken');


// <<<<<...... Admin Register Controller ......>>>>>> //
exports.adminRegister = async (req, res) => {
    try {
        const { first_name, second_name, email, dob, phone_number, gender, admin_password, designation } = req.body;
        const existingAdmin = await admin.findOne({ email });
        if (existingAdmin) {
            return res.status(409).json({
                message: "Admin already exists"
            });
        } else {
            const profilepic = req.file ? `Uploads/profile_pics/${req.file.filename}` : "";
            const newAdmin = new admin({
                first_name,
                second_name,
                email,
                dob,
                phone_number,
                gender,
                role: "Admin",
                admin_password,
                designation,
                admin_profile_pic: profilepic
            });
            await newAdmin.save();
            return res.status(201).json({
                message: "Admin registered successfully",
                admin: newAdmin
            });
        }
    } catch (err) {
        console.error("Error at admin Registeration (..from Back..)..!", err)
    }
}

// <<<<<...... Admin Login Controller ......>>>>>> //
exports.adminLogin = async (req, res) => {
    try {
        const { email, admin_password } = req.body;
        const existingAdmin = await admin.findOne({ email });
        if (!existingAdmin) {
            return res.status(404).json({
                message: "Admin not found"
            })
        }
        if (existingAdmin.admin_password !== admin_password) {
            return res.status(401).json({
                message: "Invalid password"
            })
        }

        const payload = {
            userId: existingAdmin._id,
            role: existingAdmin.role
        };

        const admin_accessToken = generateAccessToken(payload);
        const admin_refreshToken = generateRefreshToken(payload);

 

        existingAdmin.refreshTokens.push({ token: admin_refreshToken });
        existingAdmin.refreshTokens = existingAdmin.refreshTokens.slice(-5);
        await existingAdmin.save();

        //  Send refresh token in cookie
        res.cookie("refreshToken", admin_refreshToken, {
            httpOnly: true,
            secure: false, // true in production
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        const adminData = {
            _id: existingAdmin._id,
            email: existingAdmin.email,
            role: existingAdmin.role,
            first_name: existingAdmin.first_name,
            second_name: existingAdmin.second_name,
            designation: existingAdmin.designation
        };

        return res.status(200).json({
            message: "Admin logged in successfully",
            admin: adminData,
            admin_accessToken
        });

    } catch (err) {
        console.error("Error at AdminLogin:", err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

// <<<<<...... Admin ResetPassword ......>>>>>> //
exports.adminResetPassword = async (req, res) => {
    try {
        const { admin_email, new_password } = req.body;
        const existingAdmin = await admin.findOne({ admin_email });
        if (!existingAdmin) {
            return res.status(404).json({
                message: "Admin not found"
            })
        }
        existingAdmin.admin_password = new_password;
        await existingAdmin.save();
        return res.status(200).json({
            message: "Password reset successfully"
        });
    } catch (err) {
        console.error("Error at Admin Reset Password (..from Back..)...! ", err);
    }
}


exports.getAdminById = async (req, res) => {
    try {
        console.log("iass", req.params);

        const { id } = req.params;
        console.log("is", id);


        // Validate ID
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Admin ID is required"
            });
        }

        // Fetch admin and populate designation (role details)
        const Admin = await admin.findById(id)
            .populate("designation") // optional: remove if not needed
            .select("-admin_password"); // exclude password

        if (!Admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Admin fetched successfully",
            data: Admin
        });

    } catch (error) {
        console.error("Get Admin Error:", error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};



exports.refreshAccessToken = async (req, res) => {
    try {
        const token = req.cookies.refreshToken;

        if (!token) {
            return res.status(401).json({ message: "No refresh token" });
        }

        const decoded = jwt.verify(token, process.env.REFRESH_SECRET);

        const user = await admin.findById(decoded.userId);

        if (!user || !user.refreshTokens.some(t => t.token === token)) {
            return res.status(403).json({ message: "Invalid refresh token" });
        }

        const newAccessToken = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "1h" }
        );

        res.json({ accessToken: newAccessToken });

    } catch (err) {
        res.status(403).json({ message: "Refresh token expired" });
    }
};