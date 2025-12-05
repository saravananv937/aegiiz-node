const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticateToken, isAdmin } = require('../middleware/auth');
const { loginValidation, registerValidation, updateValidation, idValidation, validate } = require('../middleware/validator');

// Admin Login (No authentication required)
router.post('/login', loginValidation, validate, adminController.adminLogin);

// Admin Logout
router.post('/logout', authenticateToken, isAdmin, adminController.adminLogout);

// Get all users
router.get('/users', authenticateToken, isAdmin, adminController.getAllUsers);

// Get user by ID
router.get('/users/:id', authenticateToken, isAdmin, idValidation, validate, adminController.getUserById);

// Create new user
router.post('/users', authenticateToken, isAdmin, registerValidation, validate, adminController.createUser);

// Update user by ID
router.put('/users/:id', authenticateToken, isAdmin, idValidation, updateValidation, validate, adminController.updateUserByAdmin);

// Delete user by ID
router.delete('/users/:id', authenticateToken, isAdmin, idValidation, validate, adminController.deleteUser);

module.exports = router;
