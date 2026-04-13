const mongoose = require("mongoose");


const basicInfoSchema = new mongoose.Schema({
    astrologer_Name: {
        type: String,
        required: true
    },
    astrologer_Phone: {
        type: String,
        required: true
    },
    astrologer_Email: {
        type: String,
        unique: true
    },
    astrologer_Gender: {
        type: String,
        required: true,
    },
    astrologer_DOB: {
        type: Date,
        required: true
    },
    astrologer_State: {
        type: String,
    },
    find_expert: {
        type: Boolean,
        default: false
    },
    astrologer_profile_pic: {
        type: String,
        default: ""
    },
    astrologer_OTP: {
        type: String
    },
    astrologer_OTP_expires: {
        type: Date
    },
    isVerified: {
        type: Boolean,
        default: false
    }
});

const professionalSchema = new mongoose.Schema({
    astrologer_Expertise: {
        type: [String],
        required: true
    },
    astrologer_Languages: {
        type: [String],
        required: true
    },
    astrologer_Experience: {
        type: Number,
        required: true,
    },
    astrologer_Certificates: {
        type: [String],
        default: [],
        required: true,
    },
    astrologer_FreeTime: {
        type: Number,
        required: true,
        default: 0
    }
});


const pricingSchema = new mongoose.Schema({
    astrologer_chatPrice: {
        type: Number,
    },
    astrologer_callPrice: {
        type: Number,
    },
    astrologer_consultationPrice: {
        type: Number,
    },
});



const astrologerSchema = new mongoose.Schema({
    basicDetails: {
        type: [basicInfoSchema],
        default: []
    },
    professionalDetails: {
        type: [professionalSchema],
        default: []
    },
    priceDetails: {
        type: [pricingSchema],
        default: []
    },
    refreshTokens: [{
        token: String,
        createdAt: {
            type: Date,
            default: Date.now
        }
    }]
});


module.exports = mongoose.model('Astrologer', astrologerSchema);