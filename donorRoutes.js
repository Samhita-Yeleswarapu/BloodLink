import express from 'express';
import Donor from '../models/Donor.js';

const router = express.Router();

// 🟢 POST: Register a new donor
router.post('/register', async (req, res) => {
  try {
    const { name, bloodGroup, city, phone, userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required to register." });
    }

    const newDonor = new Donor({ name, bloodGroup, city, phone, userId });
    const savedDonor = await newDonor.save();
    res.status(201).json(savedDonor);
  } catch (err) {
    res.status(500).json({ message: "Error saving donor: " + err.message });
  }
});

// 🔍 GET: Advanced Search (Donors)
router.get('/search', async (req, res) => {
  try {
    const { bloodGroup, city, userId } = req.query;
    let query = {};

    // 1. If searching for "My Profile", filter by userId
    if (userId) {
      query.userId = userId;
    } else {
      // 2. Otherwise, filter by Blood Group and City
      if (bloodGroup && bloodGroup !== 'All' && bloodGroup !== '') {
        query.bloodGroup = bloodGroup;
      }
      if (city) {
        query.city = new RegExp(city, 'i'); 
      }
    }

    const donors = await Donor.find(query);
    res.json({ data: donors });
    
  } catch (err) {
    res.status(500).json({ message: "Server Error during search" });
  }
});

// 📊 GET: Admin Statistics
router.get('/stats', async (req, res) => {
  try {
    const total = await Donor.countDocuments();
    // Groups donors by blood group and counts them
    const counts = await Donor.aggregate([
      { $group: { _id: "$bloodGroup", count: { $sum: 1 } } },
      { $sort: { _id: 1 } } // Sorts A, B, O alphabetically
    ]);
    res.json({ total, counts });
  } catch (err) {
    res.status(500).json({ message: "Error fetching stats: " + err.message });
  }
});

// 📝 PUT: Update a donor by ID
router.put('/:id', async (req, res) => {
  try {
    const updatedDonor = await Donor.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true } 
    );
    res.json({ data: updatedDonor });
  } catch (err) {
    res.status(500).json({ message: "Error updating donor" });
  }
});

// 🗑️ DELETE: Delete a donor by ID
router.delete('/:id', async (req, res) => {
  try {
    const result = await Donor.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ message: "Donor not found" });
    }
    res.json({ message: "Donor deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting donor" });
  }
});

export default router;