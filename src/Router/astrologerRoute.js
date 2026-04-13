const express = require('express');
const router = express.Router();
const multerConfig = require('../Middlewares/multer');
const jwtMiddleware = require('../Middlewares/jwtMiddleware');
const astrologerController = require('../Controller/astrologer/astrologer_Controller');



router.post('/createAstrologer',multerConfig.fields([{ name: 'profile_image', maxCount: 1 },{ name: 'certificates', maxCount: 10 } ]),astrologerController.createAstrologer);

router.post('/requestOtp', astrologerController.requestOtp);

router.post('/verifyOtp', astrologerController.verifyOtp);

router.get('/getAstroById/:id',astrologerController.getAstrologerById);

router.put('/edit-astrologerProfile/:id', multerConfig.fields([{ name: 'astrologer_profile_pic', maxCount: 1 },{ name: 'certificates', maxCount: 10 }]),astrologerController.updateAstrologer);



module.exports = router