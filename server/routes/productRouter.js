const {Router} = require('express');
const { resizeTourImages, uploadProductPhoto, createProduct, deleteProduct, getAllProduct, getProductSearch, updateProduct, getProduct} = require('../controllers/productController');
const {protect, restrictTo} = require('../controllers/auth/authController');
const SupAdmin = require('../models/auth/supAdminModel');
const Admin = require('../models/auth/adminModel');

const router = Router();

router.get('/', getAllProduct);
router.get('/search', getProductSearch);
router.get('/:id', getProduct);

// supAdmin Controller
router.post('/supAdmin/createMeal', protect(SupAdmin), restrictTo('supAdmin'), uploadProductPhoto, resizeTourImages, createProduct);
router.delete('/supAdmin/deleteMeal/:id', protect(SupAdmin), restrictTo('supAdmin'), deleteProduct);
router.patch('/supAdmin/updateMeal/:id', protect(SupAdmin), restrictTo('supAdmin'), updateProduct);

// Admin Controller
router.post('/admin/createMeal', protect(Admin), restrictTo('admin'), uploadProductPhoto, resizeTourImages, createProduct);
router.delete('/admin/deleteMeal/:id', protect(Admin), restrictTo('admin'), deleteProduct);
router.patch('/admin/updateMeal/:id', protect(Admin), restrictTo('admin'), updateProduct);


module.exports = router;