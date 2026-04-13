const mongoose = require("mongoose");

// System Setting Item Schema
const systemSettingItemSchema = new mongoose.Schema({
    key: {
        type: String,
        required: true
    },
    enabled: {
        type: Boolean,
        default: false
    }
}, { _id: false });

// System Settings Schema
const systemSettingSchema = new mongoose.Schema({
    settingsList: {
        type: [systemSettingItemSchema],
        default: []
    }
}, { timestamps: true });

module.exports = mongoose.model("SystemSettings", systemSettingSchema);