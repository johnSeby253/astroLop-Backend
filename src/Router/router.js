const express = require('express');
const router = express.Router();

const adminRouter = require('./adminRoute');
const userRouter = require('./userRouter');
const astrologerRouter = require('./astrologerRoute');
const publicRouter = require("./publicRoute")

// Mount routers
router.use('/admin', adminRouter);
router.use('/user', userRouter);
router.use('/astrologer', astrologerRouter);
router.use('/public', publicRouter)

module.exports = router;