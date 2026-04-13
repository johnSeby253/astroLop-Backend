const mongoose = require("mongoose");


//  Refund Rules Schema (array of objects)
const refundRuleSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    enabled: {
        type: Boolean,
        default: false
    }
}, { _id: false });


//  Financial Settings
const financialSettingSchema = new mongoose.Schema({
    agora_Cost: {
        type: Number,
        required: true
    },
    platform_Margin: {
        type: Number,
        required: true
    },
    min_recharge: {
        type: Number,
        required: true
    },
    wallet_expiry: {
        type: String,
        enum: [ "3_months", "6_months", "12_months", "none"],
        required: true
    },
    refund_rules: {
        type: [refundRuleSchema],
        default: []
    }
}, { _id: false });


//  System Settings List Schema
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


// System Settings
const systemSettingSchema = new mongoose.Schema({
    settingsList: {
        type: [systemSettingItemSchema],
        default: []
    }
}, { _id: false });


// Main Schema
const mainSchema = new mongoose.Schema({
    financialSettings: {
        type: [financialSettingSchema],
        default: []
    },
    systemSettings: {
        type: [systemSettingSchema],
        default: []
    }
}, { timestamps: true });


module.exports = mongoose.model("Settings", mainSchema);