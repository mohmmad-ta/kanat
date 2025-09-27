const {Router} = require('express');
const {deleteMe, getMe, updateMe} = require('../controllers/auth/userController');
const { resizeTourImages, uploadProductPhoto, updateMeSupAdmin, deleteMeSupAdmin, getMeSupAdmin} = require('../controllers/auth/supAdminController');
const { getMeAdmin, adminDeleteSupAdmin, adminDeleteUser, adminGetUser, adminUpdateUser, adminGetAllUsers, adminGetAllSupAdmin, adminGetSupAdmin, adminUpdateSupAdmin} = require('../controllers/auth/adminController');
const {protect, restrictTo, forgotPassword, loginAdmin, loginSupAdmin, loginUser, signupUser, logout, signupAdmin, resetPassword, signupSupAdmin, updatePassword} = require('../controllers/auth/authController');
const Admin = require('./../models/auth/adminModel');
const User = require('./../models/auth/userModel');
const SupAdmin = require('../models/auth/supAdminModel');

const router = Router();
//  Authentication Controller
router.post('/admin/signup', signupAdmin);
router.post('/user/signup', signupUser);
router.post('/supAdmin/signup',protect(Admin), restrictTo('admin'), signupSupAdmin);
router.post('/supAdmin/login', loginSupAdmin);
router.post('/user/login', loginUser);
router.post('/admin/login', loginAdmin);
router.get('/logout', logout);


// User Controller
router.get('/user/me', protect(User), restrictTo('user'), getMe);
router.patch('/user/updateMe', protect(User), restrictTo('user'), updateMe);
router.delete('/user/deleteMe', protect(User), restrictTo('user'), deleteMe);
router.patch('/user/updateMyPassword', protect(User), restrictTo('user'), updatePassword);


// supAdmin Controller
router.get('/supAdmin/getMe', protect(SupAdmin), restrictTo('supAdmin'), getMeSupAdmin);
router.patch('/supAdmin/updateMe', protect(SupAdmin), restrictTo('supAdmin'), uploadProductPhoto, resizeTourImages, updateMeSupAdmin);
router.delete('/supAdmin/deleteMe', protect(SupAdmin), restrictTo('supAdmin'), deleteMeSupAdmin);


router.use(protect(Admin), restrictTo('admin'));

router.get('/admin/getMe', getMeAdmin);

router.get('/admin/user', adminGetAllUsers);
router.get('/admin/supAdmin', adminGetAllSupAdmin);

router
    .route('/admin/user/:id')
    .get(adminGetUser)
    .patch(adminUpdateUser)
    .delete(adminDeleteUser);
router
    .route('/admin/supAdmin/:id')
    .get(adminGetSupAdmin)
    .patch(adminUpdateSupAdmin)
    .delete(adminDeleteSupAdmin);

module.exports = router;