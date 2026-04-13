const userSchema = require("../../Models/user/userSchema");

exports.createUser = async (req, res) => {
    try {
        const { userName, email, password, phone } = req.body;

        // ✅ Validate input
        if (!userName || !email || !password || !phone) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        // ✅ Check if user already exists (email or phone)
        const existingUser = await userSchema.findOne({
            $or: [{ email }, { phone }],
        });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists with this email or phone",
            });
        }

        // ✅ Create user
        const user = await userSchema.create({
            userName,
            email,
            password,
            phone,
        });

        // Don't send password in response
        const userResponse = {
            _id: user._id,
            userName: user.userName,
            email: user.email,
            phone: user.phone,
        };

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: userResponse,
        });

    } catch (error) {
        console.error("Create User Error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};