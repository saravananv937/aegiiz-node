const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticateToken } = require('../middleware/auth');
const { loginValidation, registerValidation, updateValidation, validate } = require('../middleware/validator');

// User Registration (No authentication required)
router.post('/register', registerValidation, validate, userController.userRegister);

// User Login (No authentication required)
router.post('/login', loginValidation, validate, userController.userLogin);

// User Logout
router.post('/logout', authenticateToken, userController.userLogout);

// Get own profile
router.get('/profile', authenticateToken, userController.getOwnProfile);

// Update own profile
router.put('/profile', authenticateToken, updateValidation, validate, userController.updateOwnProfile);

// Delete own account
router.delete('/profile', authenticateToken, userController.deleteOwnAccount);

module.exports = router;
