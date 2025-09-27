const {Router} = require('express');
const {createOrder, getAllMyOrder, getOrderStatus, changStatus} = require('../controllers/orderController');
const {protect, restrictTo} = require('../controllers/auth/authController');
const User = require('./../models/auth/userModel');
const SupAdmin = require('../models/auth/supAdminModel');
const Admin = require('../models/auth/adminModel');

const router = Router();



// user Controller
router.get('/user/myAllOrders', protect(User), restrictTo('user'), getAllMyOrder('userId'));
router.post('/user/createOrder', protect(User), restrictTo('user'), createOrder);

// supAdmin Controller
router.get('/supAdmin/myAllOrders', protect(SupAdmin), restrictTo('supAdmin'), getAllMyOrder('restaurantId'));
router.get('/supAdmin/myAllOrders', protect(SupAdmin), restrictTo('supAdmin'), getAllMyOrder('restaurantId'));
router.get('/supAdmin/getOrderStatus/:id', protect(SupAdmin), restrictTo('supAdmin'), getOrderStatus('restaurantId'));
router.patch('/supAdmin/changStatus', protect(SupAdmin), restrictTo('supAdmin'), changStatus('restaurantId'));

// Admin Controller
router.get('/admin/myAllOrders', protect(Admin), restrictTo('admin'), getAllMyOrder('restaurantId'));
router.get('/admin/myAllOrders', protect(Admin), restrictTo('admin'), getAllMyOrder('restaurantId'));
router.get('/admin/getOrderStatus/:id', protect(Admin), restrictTo('admin'), getOrderStatus('restaurantId'));
router.patch('/admin/changStatus', protect(Admin), restrictTo('admin'), changStatus('restaurantId'));



module.exports = router;