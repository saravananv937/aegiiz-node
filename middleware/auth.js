const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verify JWT Token and check if it's still active
const authenticateToken = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access token is required'
      });
    }

    // Verify token
    jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
      if (err) {
        return res.status(403).json({
          success: false,
          message: 'Invalid or expired token'
        });
      }

      // Check if token is still active in database
      const isTokenValid = await User.verifyActiveToken(decoded.userId, token);
      
      if (!isTokenValid) {
        return res.status(403).json({
          success: false,
          message: 'Token has been invalidated. Please login again from this device.'
        });
      }

      // Get user details
      const user = await User.findById(decoded.userId);
      
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      // Attach user info to request
      req.user = {
        userId: decoded.userId,
        email: decoded.email,
        role: decoded.role
      };
      req.token = token;

      next();
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Authentication error',
      error: error.message
    });
  }
};

// Check if user is admin
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.'
    });
  }
  next();
};

// Check if user is accessing their own data or is admin
const isOwnerOrAdmin = (req, res, next) => {
  const requestedUserId = parseInt(req.params.id);
  
  if (req.user.role === 'admin' || req.user.userId === requestedUserId) {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only access your own data.'
    });
  }
};

module.exports = {
  authenticateToken,
  isAdmin,
  isOwnerOrAdmin
};
