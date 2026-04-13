const financialSettingsSchema = require("../../../Models/admin/Settings/financialSettingsSchema");


exports.getFinancialSettings = async (req, res) => {
    try {
        const settings = await financialSettingsSchema.findOne(); // Assuming only one settings document exists
        if (!settings) {
            return res.status(404).json({ message: "Financial settings not found" });
        }
        res.status(200).json(settings);
    } catch (error) {
        console.error("Error fetching financial settings:", error);
        res.status(500).json({ message: "Server error" });
    }
};


exports.updateFinancialSettings = async (req, res) => {
    try {
        const { agora_Cost, min_recharge, platform_Margin, refund_rules: refundRuleIds, wallet_expiry } = req.body;

        // Find the settings document (assuming a single document)
        let settings = await financialSettingsSchema.findOne();

        if (!settings) {
            // If not found, create a new one with default refund rules structure
            const defaultRefundRules = [
                { id: 1, name: "Require reason for all refunds", enabled: false },
                { id: 2, name: "Any refund > ₹1,000 requires Senior Admin approval", enabled: false },
                { id: 3, name: "Refunds only allowed within 7 days of session", enabled: false },
                { id: 4, name: "All requests for refunds must be logged", enabled: false },
            ];

            settings = new financialSettingsSchema({
                agora_Cost,
                min_recharge,
                platform_Margin,
                wallet_expiry,
                refund_rules: defaultRefundRules.map(rule => ({
                    ...rule,
                    enabled: refundRuleIds?.includes(rule.id) || false
                }))
            });
        } else {
            // Update the basic fields
            if (agora_Cost !== undefined) settings.agora_Cost = agora_Cost;
            if (min_recharge !== undefined) settings.min_recharge = min_recharge;
            if (platform_Margin !== undefined) settings.platform_Margin = platform_Margin;
            if (wallet_expiry !== undefined) settings.wallet_expiry = wallet_expiry;

            // Update refund rules enabled status based on the array of IDs sent
            if (Array.isArray(refundRuleIds)) {
                settings.refund_rules = settings.refund_rules.map(rule => ({
                    ...rule.toObject(),
                    enabled: refundRuleIds.includes(rule.id)
                }));
            }
        }

        await settings.save();
        res.status(200).json({ message: "Financial settings updated successfully", settings });
    } catch (error) {
        console.error("Error updating financial settings:", error);
        res.status(500).json({ message: "Server error" });
    }
};