const mongoose = require("mongoose");


const adminWalletSchema = new mongoose.Schema({
    package_Name: {
        type: String,
        required: true,
        trim: true
    },
    package_Label: {
        type: String,
        required: true,
        trim: true
    },
    base_Amount: {
        type: Number,
        required: true,
        min: 0
    },
    offer_Credits: {
        type: Number,
        required: true,
        min: 0
    },
    total_Credits: {
        type: Number,
        required: true,
        min: 0
    },
    package_Status: {
        type: Boolean,
        default:true
    },
    first_timeOffer: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const AdminWallet = mongoose.model('AdminWallet', adminWalletSchema);
module.exports = AdminWallet;