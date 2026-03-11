import mongoose from 'mongoose';

const donorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    bloodGroup: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: { type: [Number], default: [0, 0] }
    },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }

}, { timestamps: true });

// Indexing for location-based searches later
donorSchema.index({ location: '2dsphere' });

// Use export default for ES Modules
export default mongoose.model('Donor', donorSchema);
