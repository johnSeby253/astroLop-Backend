const admin = require('../../Models/admin/adminSchema');
const Astrologer = require('../../Models/astrologer/astrologerSchema');
const jwt = require('jsonwebtoken');


exports.refreshAccessToken = async (req, res) => {
    try {
        const token = req.cookies.refreshToken;

        if (!token) {
            return res.status(401).json({ message: "No refresh token" });
        }

        const decoded = jwt.verify(token, process.env.REFRESH_SECRET);
        console.log("Decoded",decoded.role);

        let user;
        switch (decoded.role) {
            case "admin":
                user = await admin.findById(decoded.userId);
                break;
            case "astrologer":
                user = await Astrologer.findById(decoded.userId);
                break;
            // case "user":
            //     user = await User.findById(decoded.userId);
            //     break;
        }

        if (!user || !user.refreshTokens.some(t => t.token === token)) {
            return res.status(403).json({ message: "Invalid refresh token" });
        }

        const newAccessToken = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "1h    " }
        );

        res.json({ accessToken: newAccessToken });

    } catch (err) {
        res.status(403).json({ message: "Refresh token expired" });
    }
};