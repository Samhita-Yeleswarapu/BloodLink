import express from 'express';
import User from '../models/User.js';
const router = express.Router();

// POST: http://localhost:5000/api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // 1. Find user by email
    const user = await User.findOne({ email });
    
    // 2. Check if user exists and password matches (Simple comparison for now)
    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 3. Return user data (excluding password)
    res.json({ 
      id: user._id, 
      name: user.name, 
      email: user.email 
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;