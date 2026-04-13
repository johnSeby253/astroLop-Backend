const mongoose = require("mongoose");

// Refund Rules Schema (for financial settings)
const refundRuleSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    enabled: {
        type: Boolean,
        default: false
    },
    id:{
        type:Number,
        required: true,
        unique:true
    }
}, { _id: false });

// Financial Settings Schema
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
        enum: ["3_months", "6_months", "12_months", "no_expiry"]
        , required: true
    },
    refund_rules: {
        type: [refundRuleSchema],
        default: []
    }
}, { timestamps: true });

module.exports = mongoose.model("FinancialSettings", financialSettingSchema);