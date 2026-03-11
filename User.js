import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // In a real app, we would hash this
  name: { type: String, required: true }
});

export default mongoose.model('User', userSchema);