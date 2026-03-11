import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// IMPORTANT: In ES Modules, you MUST include the .js extension in the file path
import donorRoutes from './routes/donorRoutes.js';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors()); // Allows your React app (port 3000) to talk to this server (port 5000)
app.use(express.json()); // Allows the server to understand JSON data sent from the frontend

// Routes
// This prefix means all donor routes will start with http://localhost:5000/api/donors
app.use('/api/donors', donorRoutes);

// Root test route
app.get('/', (req, res) => {
    res.send('Blood Donor API is running...');
});

// Database Connection & Server Start
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.error('❌ Error: MONGO_URI is not defined in .env file');
    process.exit(1);
}

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB Connected Successfully');
        app.listen(PORT, () => {
            console.log(`🚀 Server is flying on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('❌ MongoDB Connection Failed:', err.message);
    });

