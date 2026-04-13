const generateRtcToken = require("../../Middlewares/agoraToken");
const callSessionSchema = require("../../Models/public/callSessionSchema");
const { getIO, emitIncomingCall, socketEvents } = require("../../Socket/socket");


exports.getRtcToken = (req, res) => {
    try {
        const { callerId, receiverId, userRole, channel } = req.query;

        if (!callerId || !receiverId || !userRole) {
            return res.status(400).json({
                message: "callerId, receiverId and userRole are required",
            });
        }

        let uid;

        if (userRole === "caller") {
            uid = callerId;
        } else if (userRole === "receiver") {
            uid = receiverId;
        } else {
            return res.status(400).json({
                message: "Invalid userRole",
            });
        }

        // ✅ Safe channel handling
        let channelName;

        if (channel && userRole === "receiver") {
            channelName = channel;
        } else {
            const ids = [callerId, receiverId].sort();
            channelName = `call_${ids[0]}_${ids[1]}`;
        }

        const token = generateRtcToken(channelName, uid);

        console.log("channelName:", channelName);
        console.log("uid:", uid);
        console.log("Token:", token);

        // ✅ Only caller triggers incoming call
        if (userRole === "caller") {
             console.log("🚀 Triggering incoming call event...");
            socketEvents.incomingCall(receiverId, {
                callerId,
                receiverId,
                channelName,
                callType: "audio",
                timestamp: Date.now()
            });
        }

        res.json({
            token,
            channelName,
            uid
        });

    } catch (error) {
        console.error("Agora Token Error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};


// exports.startCall = async (req, res) => {
//     try {
//         const { callerId, receiverId } = req.body;

//         if (!callerId || !receiverId) {
//             return res.status(400).json({
//                 message: "Something went Wrong.Please try again.!",
//                 logMessage: "callerId and receiverId are required"
//             });
//         }

//         // 1. Create DB entry
//         const callSession = new callSessionSchema({
//             caller: callerId,
//             receiver: receiverId,
//             status: "requested",
//         });

//         const channelName = `call_${callSession._id}`;
//         callSession.channelName = channelName;

//         await callSession.save();
        
//         // ✅ 2. EMIT SOCKET EVENT (THIS WAS MISSING)
//         socketEvents.incomingCall(receiverId.toString(), {
//             callId: callSession._id,
//             callerId,
//             channelName,
//         });
//         // 3. Send response to caller
//         res.json({
//             channelName,
//             callId: callSession._id,
//         });

//     } catch (err) {
//         console.error("Start Call Error:", err);
//         return res.status(500).json({
//             message: "Internal server error",
//         });
//     }
// };

// exports.acceptCall = async (req, res) => {
//     try {
//         const { callId } = req.body;

//         if (!callId) {
//             return res.status(400).json({
//                 message: "callId is required",
//             });
//         }

//         // 1. Find and update call
//         const call = await callSessionSchema.findByIdAndUpdate(
//             callId,
//             {
//                 status: "accepted",
//                 acceptedAt: new Date(),
//             },
//             { new: true }
//         );

//         if (!call) {
//             return res.status(404).json({
//                 message: "Call not found",
//             });
//         }

//         socketEvents.callAccepted(call);

//         // 3. Response
//         res.json({
//             message: "Call accepted",
//             callId: call._id,
//             channelName: call.channelName,
//         });

//     } catch (error) {
//         console.error("Accept Call Error:", error);
//         res.status(500).json({ message: "Internal server error" });
//     }
// };