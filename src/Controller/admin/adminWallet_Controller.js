const adminwallet = require('../../Models/admin/adminWalletSchema')



exports.createAdminWallet = async (req, res) => {
    try {
        const {
            package_Name,
            package_Label,
            base_Amount,
            offer_Credits,
            total_Credits,
            first_timeOffer
        } = req.body;

        if (!package_Name || !package_Label || base_Amount == null || offer_Credits == null || total_Credits == null) {
            return res.status(400).json({
                success: false,
                message: "package_Name, package_Label, base_Amount, and offer_Credits are required"
            });
        }

        const newWallet = new adminwallet({
            package_Name,
            package_Label,
            base_Amount,
            offer_Credits,
            total_Credits,
            package_Status: true, // default active
            first_timeOffer // optional boolean
        });

        // Save to database
        const savedWallet = await newWallet.save();
        return res.status(201).json({
            success: true,
            message: "Wallet created successfully",
            data: savedWallet
        });
    } catch (err) {
        console.error("Error creating admin wallet:", err);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: err.message
        });
    }
}

exports.getAllWalletPackages = async (req, res) => {
   
    
    try {
        const wallets = await adminwallet.find().sort({ createdAt: -1 }); // latest first

        return res.status(200).json({
            success: true,
            message: "Wallet packages fetched successfully",
            count: wallets.length,
            data: wallets
        });
    } catch (err) {
        console.error("Error at getting wallet packages:", err);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: err.message
        });
    }
}

exports.deleteWalletPackageById = async (req, res) => {
    try {
        const { _id } = req.params;

        if (!_id) {
            return res.status(400).json({
                success: false,
                message: "Wallet package ID is required"
            });
        }

        const deletedWallet = await adminwallet.findByIdAndDelete(_id);

        if (!deletedWallet) {
            return res.status(404).json({
                success: false,
                message: "Wallet package not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Wallet package deleted successfully",
            data: deletedWallet
        });

    } catch (err) {
        console.error("Error deleting wallet package:", err);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: err.message
        });
    }
};

exports.updateWallet = async (req, res) => {
    try {
        const { id } = req.params;
        const { package_Status, first_timeOffer } = req.body;

        console.log("PackageStatus",package_Status);
        

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Wallet ID is required"
            });
        }

        const updateFields = {};
        let message = "Wallet updated successfully";

        if (typeof package_Status === "boolean") {
            updateFields.package_Status = package_Status;
            message = "Package status updated successfully";
        }

        if (typeof first_timeOffer === "boolean") {
            updateFields.first_timeOffer = first_timeOffer;
            message = "First time offer updated successfully";
        }

        // If both updated
        if (
            typeof package_Status === "boolean" &&
            typeof first_timeOffer === "boolean"
        ) {
            message = "Wallet status and first time offer updated successfully";
        }

        if (Object.keys(updateFields).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        const updatedWallet = await adminwallet.findByIdAndUpdate(
            id,
            { $set: updateFields },
            { new: true, runValidators: true }
        );

        if (!updatedWallet) {
            return res.status(404).json({
                success: false,
                message: "Wallet not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: message,
            data: updatedWallet
        });

    } catch (err) {
        console.error("Error updating wallet:", err);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: err.message
        });
    }
};