const Astrologer = require('../../Models/astrologer/astrologerSchema');
const jwt = require('jsonwebtoken');

// Controller to create an astrologer
exports.createAstrologer = async (req, res) => {
    try {
        // Parse JSON fields from FormData
        const basic = JSON.parse(req.body.basic);
        const professional = JSON.parse(req.body.professional);
        const priceSettings = JSON.parse(req.body.priceSettings);

        // Profile image (Multer)
        const profileImageFile = req.files['profile_image']?.[0];
        const profileImagePath = profileImageFile ? profileImageFile.path : "";

        // Certificates (Multer)
        const certificateFiles = req.files['certificates'] || [];
        const certificatePaths = certificateFiles.map(file => file.path);

        // Construct the basicDetails object
        const basicDetails = {
            astrologer_Name: basic.full_name,
            astrologer_Phone: basic.phone,
            astrologer_Email: basic.email,
            astrologer_Gender: basic.gender,
            astrologer_DOB: basic.dob,
            astrologer_State: basic.state,
            find_expert: basic.find_expert,
            astrologer_profile_pic: profileImagePath
        };

        // Construct the professionalDetails object
        const professionalDetails = {
            astrologer_Expertise: professional.expertise || [],
            astrologer_Languages: professional.languages || [],
            astrologer_Experience: professional.yearsOfExperience?.toString() || "0",
            astrologer_Certificates: certificatePaths,
            astrologer_FreeTime: professional.astrologer_FreeTime || 20
        };

        // Construct the priceDetails object
        const priceDetails = {
            astrologer_chatPrice: priceSettings?.chat_price || "0",
            astrologer_callPrice: priceSettings?.call_price || "0",
            astrologer_consultationPrice: priceSettings?.expert_price || "0"
        };

        // Create the astrologer document
        const newAstrologer = new Astrologer({
            basicDetails: [basicDetails],
            professionalDetails: [professionalDetails],
            priceDetails: [priceDetails]
        });

        // Save to DB
        const savedAstrologer = await newAstrologer.save();

        res.status(201).json({
            success: true,
            message: "Astrologer created successfully",
            data: savedAstrologer
        });

    } catch (error) {
        console.error("Error creating astrologer:", error);

        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


exports.requestOtp = async (req, res) => {
    try {
        const { email, phone } = req.body;

        if (!email && !phone) {
            return res.status(400).json({ success: false, message: "Email or phone number is required" });
        }

        // Find astrologer by email or phone
        const astrologer = await Astrologer.findOne({
            $or: [
                { "basicDetails.astrologer_Email": email },
                { "basicDetails.astrologer_Phone": phone }
            ]
        });

        if (!astrologer) {
            return res.status(404).json({ success: false, message: "Astrologer not found" });
        }

        // Hardcoded OTP for now
        const otp = "000000";
        const otpExpires = new Date(Date.now() + 5 * 60 * 1000); // 5 min expiry

        astrologer.basicDetails[0].astrologer_OTP = otp;
        astrologer.basicDetails[0].astrologer_OTP_expires = otpExpires;
        astrologer.basicDetails[0].isVerified = false;

        await astrologer.save();

        // TODO: Send OTP via SMS or Email
        console.log(`OTP for ${email || phone}: ${otp}`);

        res.status(200).json({ success: true, message: "OTP sent successfully" });

    } catch (error) {
        console.error("Error requesting OTP:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};


exports.verifyOtp = async (req, res) => {
    try {
        const { email, phone, otp } = req.body;

        if (!otp || (!email && !phone)) {
            return res.status(400).json({ success: false, message: "OTP and email/phone are required" });
        }

        const astrologer = await Astrologer.findOne({
            $or: [
                { "basicDetails.astrologer_Email": email },
                { "basicDetails.astrologer_Phone": phone }
            ]
        });

        if (!astrologer) {
            return res.status(404).json({ success: false, message: "Astrologer not found" });
        }

        const basic = astrologer.basicDetails[0];

        // Check OTP
        if (basic.astrologer_OTP !== otp) {
            return res.status(400).json({ success: false, message: "Invalid OTP" });
        }

        // Check expiry
        if (basic.astrologer_OTP_expires < new Date()) {
            return res.status(400).json({ success: false, message: "OTP expired" });
        }

        // OTP is correct, mark as verified
        basic.isVerified = true;
        basic.astrologer_OTP = null;
        basic.astrologer_OTP_expires = null;

        await astrologer.save();

        // Generate JWT
        const token = jwt.sign(
            { UserId: astrologer._id }, // payload
            process.env.JWT_SECRET_KEY, // secret key
            { expiresIn: '7d' } // token valid for 7 days
        );

        res.status(200).json({
            success: true,
            message: "OTP verified successfully",
            token,
            data: astrologer
        });

    } catch (error) {
        console.error("Error verifying OTP:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};


exports.getAstrologerById = async (req, res) => {
    try {
        const { id } = req.params;

        const astrologer = await Astrologer.findById(id);

        if (!astrologer) {
            return res.status(404).json({
                success: false,
                message: "Astrologer not found"
            });
        }

        res.status(200).json({
            success: true,
            data: astrologer
        });

    } catch (error) {
        console.error("Error fetching astrologer:", error);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


exports.updateAstrologer = async (req, res) => {
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);
    try {
        const { id } = req.params;
        console.log("Params", req.params);

        console.log("Id", req.params);


        const basic = req.body.basic ? JSON.parse(req.body.basic) : null;
        const professional = req.body.professional ? JSON.parse(req.body.professional) : null;
        const priceSettings = req.body.priceSettings ? JSON.parse(req.body.priceSettings) : null;

        const profileImageFile = req.files?.['astrologer_profile_pic']?.[0];
        const profileImagePath = profileImageFile ? profileImageFile.path : null;

        const certificateFiles = req.files?.['certificates'] || [];
        const certificatePaths = certificateFiles.map(file => file.path);

        const updateFields = {};
        const pushFields = {};

        // BASIC DETAILS
        if (basic) {
            updateFields["basicDetails.0.astrologer_Name"] = basic.full_name;
            updateFields["basicDetails.0.astrologer_Phone"] = basic.phone;
            updateFields["basicDetails.0.astrologer_Email"] = basic.email;
            updateFields["basicDetails.0.astrologer_Gender"] = basic.gender;
            updateFields["basicDetails.0.astrologer_DOB"] = basic.dob;
            updateFields["basicDetails.0.astrologer_State"] = basic.state;
            updateFields["basicDetails.0.find_expert"] = basic.find_expert;
        }

        if (profileImagePath) {
            updateFields["basicDetails.0.astrologer_profile_pic"] = profileImagePath;
        }

        // PROFESSIONAL DETAILS
        if (professional) {
            updateFields["professionalDetails.0.astrologer_Expertise"] = professional.expertise;
            updateFields["professionalDetails.0.astrologer_Languages"] = professional.languages;
            updateFields["professionalDetails.0.astrologer_Experience"] = professional.yearsOfExperience;
            updateFields["professionalDetails.0.astrologer_FreeTime"] = professional.astrologer_FreeTime;
        }

        // PUSH NEW CERTIFICATES
        if (certificatePaths.length > 0) {
            pushFields["professionalDetails.0.astrologer_Certificates"] = {
                $each: certificatePaths
            };
        }

        // PRICE DETAILS
        if (priceSettings) {
            updateFields["priceDetails.0.astrologer_chatPrice"] = priceSettings.chat_price;
            updateFields["priceDetails.0.astrologer_callPrice"] = priceSettings.call_price;
            updateFields["priceDetails.0.astrologer_consultationPrice"] = priceSettings.expert_price;
        }

        const updatedAstrologer = await Astrologer.findByIdAndUpdate(
            id,
            {
                ...(Object.keys(updateFields).length && { $set: updateFields }),
                ...(Object.keys(pushFields).length && { $push: pushFields })
            },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: "Astrologer updated successfully",
            data: updatedAstrologer
        });

    } catch (error) {
        console.error("Error updating astrologer:", error);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};