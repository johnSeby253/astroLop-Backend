const express = require('express');
const router = express.Router();
const multerConfig = require('../Middlewares/multer');
const jwtMiddleware = require('../Middlewares/verifyTokens');
const adminAuthController = require('../Controller/admin/adminAuth_Controller');
const adminRoleController = require('../Controller/admin/roleAndPermission_Controller');
const adminWalletController = require('../Controller/admin/adminWallet_Controller');
const adminFinancialController = require('../Controller/admin/Settings/financialSettings_controller');
const adminSystemController = require('../Controller/admin/Settings/systemSettings_controller');
const blogController = require('../Controller/admin/blogs_Controller');



// <<<<<...... Admin Routes ......>>>>>> //



// <<<<<------ Authentication ------->>>>> //

// <<<<<...... Admin Register ......>>>>>> //
router.post('/register', multerConfig.single('admin_profile_pic'), adminAuthController.adminRegister);

// <<<<<...... Admin Login ......>>>>>> //
router.post('/login', adminAuthController.adminLogin);

// <<<<<...... Admin ResetPassword ......>>>>>> //
router.post('/reset-password', adminAuthController.adminResetPassword);

// <<<<<..... Get Admin By Id ......>>>>> //
router.get('/getAdminById/:id', adminAuthController.getAdminById);


// <<<<<------ Roles & Permissions ------->>>>> //

// <<<<<...... Admin create Roles & permissions ......>>>>>> //
router.post('/create_roles',jwtMiddleware, adminRoleController.create_admin_roles);

// <<<<<...... Admin get Roles & permissions ......>>>>>> //
router.get('/getallRolesAndPermissions',jwtMiddleware, adminRoleController.getAdminRoles);

// <<<<<...... Admin edit Roles & permissions ......>>>>>> //
router.put('/editRolesAndPermissions',jwtMiddleware, adminRoleController.editRoleAndPermissions);

// <<<<<...... Admin get Roles & permissions By id ......>>>>>> //
router.get('/getRolesAndPermissionById',jwtMiddleware, adminRoleController.getRoleandPermissionsById);



// <<<<<------Wallet Packages ------->>>>> //

// <<<<<...... Admin create Wallet ......>>>>>> //
router.post('/createAdminWallet',jwtMiddleware, adminWalletController.createAdminWallet);

// <<<<<...... Admin get All Wallet ......>>>>>> //
router.get('/getAllWalletPackagesList',jwtMiddleware, adminWalletController.getAllWalletPackages);

// <<<<<...... Delete Wallet ById......>>>>>> //
router.delete('/deleteWalletById/:_id',jwtMiddleware, adminWalletController.deleteWalletPackageById);

// <<<<<......Update Wallet By id......>>>>>> //
router.patch('/updateWallet/:id',jwtMiddleware, adminWalletController.updateWallet);



// <<<<<------ Settings ------->>>>> //


// <<<<<------ Settings Financial ------->>>>> //

// <<<<<......Update financial settings......>>>>>> //
router.put('/updatedFinancialSettings',jwtMiddleware, adminFinancialController.updateFinancialSettings);

// <<<<<......get financial settings......>>>>>> //
router.get('/getFinancialSettings',jwtMiddleware, adminFinancialController.getFinancialSettings);


// <<<<<------ System Settings ------->>>>> //

// <<<<<......Update System settings......>>>>>> //
router.put('/updatedSystemSettings',jwtMiddleware, adminSystemController.updateSystemSettings);

// <<<<<......get System settings......>>>>>> //
router.get('/getSystemSettings',jwtMiddleware, adminSystemController.getSystemSettings);



// <<<<<------ Blogs ------->>>>> //

// <<<<<...... Creating New Blogs ......>>>>>> //
router.post('/create-blog',jwtMiddleware,multerConfig.array("blogImages", 10), blogController.createBlog);









module.exports = router