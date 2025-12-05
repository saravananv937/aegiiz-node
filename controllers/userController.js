const User = require('../models/User');
const { hashPassword, comparePassword } = require('../utils/bcrypt');
const { generateToken } = require('../utils/jwt');

// User Login
const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findByEmail(email);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check if user role is 'user'
    if (user.role !== 'user') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Please use the appropriate login endpoint.'
      });
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check active device count
    const activeDevices = await User.getActiveDeviceCount(user.id);
    const maxDevices = parseInt(process.env.MAX_DEVICES) || 2;
    
    if (activeDevices >= maxDevices) {
      return res.status(403).json({
        success: false,
        message: `Maximum ${maxDevices} devices allowed. Please logout from another device first.`,
        activeDevices: activeDevices,
        maxDevices: maxDevices
      });
    }

    // Generate new JWT token
    const token = generateToken(user.id, user.email, user.role);

    // Save new token
    await User.updateToken(user.id, token);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          profileimage_url: user.profileimage_url
        },
        token,
        tokenType: 'Bearer'
      }
    });
  } catch (error) {
    console.error('User login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message
    });
  }
};

// User Registration
const userRegister = async (req, res) => {
  try {
    const { name, email, phone, password, profileimage_url } = req.body;

    // Check if user already exists
    const existingUser = await User.findByEmail(email);

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const newUser = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      role: 'user',
      profileimage_url: profileimage_url || null
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: newUser
    });
  } catch (error) {
    console.error('User registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: error.message
    });
  }
};

// Get Own Profile
const getOwnProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Remove sensitive data
    delete user.password;
    delete user.active_token;

    res.status(200).json({
      success: true,
      message: 'Profile retrieved successfully',
      data: user
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Update Own Profile
const updateOwnProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { name, email, phone, profileimage_url } = req.body;

    // Check if user exists
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if email is already taken by another user
    if (email && email !== user.email) {
      const existingUser = await User.findByEmail(email);
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'Email already in use'
        });
      }
    }

    // Update user
    const updatedUser = await User.update(userId, {
      name: name || user.name,
      email: email || user.email,
      phone: phone || user.phone,
      profileimage_url: profileimage_url !== undefined ? profileimage_url : user.profileimage_url
    });

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedUser
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Delete Own Account
const deleteOwnAccount = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Delete user
    await User.delete(userId);

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// User Logout
const userLogout = async (req, res) => {
  try {
    // Clear specific token (current device)
    await User.clearToken(req.user.userId, req.token);

    res.status(200).json({
      success: true,
      message: 'Logout successful'
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during logout',
      error: error.message
    });
  }
};

module.exports = {
  userLogin,
  userRegister,
  getOwnProfile,
  updateOwnProfile,
  deleteOwnAccount,
  userLogout
};
