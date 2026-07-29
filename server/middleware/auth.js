const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'autocare_secret_key_123456';

const extractToken = (req) => {
  if (req.cookies?.auth_session) {
    return req.cookies.auth_session;
  }
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7).trim();
  }
  return null;
};

// Global middleware to populate req.user if a session exists
const authenticateUser = async (req, res, next) => {
  try {
    const token = extractToken(req);
    if (!token) {
      req.user = null;
      return next();
    }

    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      req.user = null;
      return next();
    }

    const user = await User.findById(decoded.dbId);
    if (!user || user.status === 'Inactive' || user.status === 'Suspended') {
      req.user = null;
      return next();
    }

    req.user = user;
    req.userId = user.id;
    next();
  } catch (err) {
    req.user = null;
    next();
  }
};

const requireAuth = async (req, res, next) => {
  if (req.user) {
    return next();
  }

  try {
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        error: 'Authentication required. Please login.' 
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ 
        success: false, 
        error: 'Invalid or expired session. Please login again.' 
      });
    }

    const user = await User.findById(decoded.dbId);
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        error: 'User not found. Please login again.' 
      });
    }

    if (user.status === 'Inactive' || user.status === 'Suspended') {
      return res.status(403).json({ 
        success: false, 
        error: 'Your account has been disabled. Please contact support.' 
      });
    }

    req.user = user;
    req.userId = user.id;
    next();
  } catch (err) {
    res.status(500).json({ 
      success: false, 
      error: 'Authentication failed. Please try again.' 
    });
  }
};

// Role-based authorization middleware
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        success: false, 
        error: 'Authentication required' 
      });
    }
    
    // Support case insensitive role check
    const userRole = req.user.role;
    const hasRole = roles.some(r => r.toLowerCase() === userRole.toLowerCase());
    
    if (!hasRole) {
      return res.status(403).json({ 
        success: false, 
        error: 'Insufficient permissions' 
      });
    }
    
    next();
  };
};

module.exports = { authenticateUser, requireAuth, requireRole };
