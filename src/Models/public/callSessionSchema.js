const mongoose = require("mongoose");

const callSessionSchema = new mongoose.Schema({
    channelName: {
        type: String,
        required: true,
    },

    caller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },

    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Astrologer",
    },

    callType: {
        type: String,
        enum: ["voice", "video"],
        default: "voice",
    },

    status: {
        type: String,
        enum: ["requested", "accepted", "rejected", "ongoing", "ended", "missed"],
        default: "requested",
    },

    startedAt: Date,
    endedAt: Date,

    duration: {
        type: Number, // seconds
        default: 0,
    },

    ratePerMinute: {
        type: Number, // astrologer rate
    },

    totalAmount: {
        type: Number,
        default: 0,
    },

    paymentStatus: {
        type: String,
        enum: ["pending", "processing", "completed", "failed"],
        default: "pending",
    },
    priority: {
        type: Number,
        default: 0
    },
    endedReason: {
        type: String,
        enum: [
            "user_hangup",
            "astrologer_hangup",
            "missed",
            "rejected",
            "network_error",
            "insufficient_balance"
        ]
    },
    walletTransactionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "WalletTransaction"
    },
    acceptedAt: Date,


}, { timestamps: true });
callSessionSchema.index(
    { receiver: 1 },
    { partialFilterExpression: { status: { $in: ["requested", "accepted", "ongoing"] } } }
);


module.exports = mongoose.model("CallSession", callSessionSchema);