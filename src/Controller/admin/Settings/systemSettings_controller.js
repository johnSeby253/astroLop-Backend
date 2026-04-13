const SystemSettings = require("../../../Models/admin/Settings/systemSettingsSchema"); // adjust path as needed

// GET: Fetch system settings
exports.getSystemSettings = async (req, res) => {
    try {
        let settings = await SystemSettings.findOne();

        // If no settings exist, create default
        if (!settings) {
            settings = await SystemSettings.create({ settingsList: [] });
        }

        res.status(200).json({
            success: true,
            data: settings
        });
    } catch (error) {
        console.error("Error fetching system settings:", error);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

// PUT: Update system settings
exports.updateSystemSettings = async (req, res) => {
    try {
        const { settingsList } = req.body;

        if (!Array.isArray(settingsList)) {
            return res.status(400).json({
                success: false,
                message: "settingsList must be an array"
            });
        }

        let settings = await SystemSettings.findOne();

        if (!settings) {
            // If settings don't exist, create a new document
            settings = new SystemSettings({ settingsList });
        } else {
            // Update existing settings
            settings.settingsList = settingsList;
        }

        await settings.save();

        res.status(200).json({
            success: true,
            data: settings
        });
    } catch (error) {
        console.error("Error updating system settings:", error);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};