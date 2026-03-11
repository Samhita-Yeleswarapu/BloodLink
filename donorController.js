import Donor from '../models/Donor.js'; // Note the .js extension and no curly braces

// 1. Register a new Donor
export async function registerDonor(req, res) {
    try {
        // Use Donor.create, not just create
        const newDonor = await Donor.create(req.body);
        res.status(201).json({ success: true, data: newDonor });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
}

// 2. Get All Donors (Filtered by Blood Group)
export async function getDonors(req, res) {
    try {
        const { bloodGroup, city } = req.query;
        let query = {};
        
        if (bloodGroup) query.bloodGroup = bloodGroup;
        if (city) query.city = city;

        // Use Donor.find, not just find
        const donors = await Donor.find(query);
        res.status(200).json({ success: true, count: donors.length, data: donors });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}