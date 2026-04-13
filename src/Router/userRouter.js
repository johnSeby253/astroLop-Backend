const express = require('express');
const router = express.Router();
const multerConfig = require('../Middlewares/multer');
const jwtMiddleware = require('../Middlewares/verifyTokens');
const userController = require('../Controller/user/UserController')



// <<<<<...... User Routes ......>>>>>> //



// <<<<<------ Authentication ------->>>>> //

// <<<<<...... User Register ......>>>>>> //
router.post('/createUser', userController.createUser);











module.exports = router