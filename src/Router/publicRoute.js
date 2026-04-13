const express = require('express');
const router = express.Router();
const refreshController = require('../Controller/public/refereshAccesToken');
const agoraController = require('../Controller/public/agoraController');


router.post('/refreshToken', refreshController.refreshAccessToken);

router.get('/agoraToken', agoraController.getRtcToken);
// router.post('/startCall', agoraController.startCall);
// router.post('/acceptCall', agoraController.acceptCall);





module.exports = router