// Load environment variables
require('dotenv').config({ path: './config/.env' });

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const movieRoutes = require('./routes/movies');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection (optional)
if (process.env.ATLAS_URI) {
    mongoose.connect(process.env.ATLAS_URI)
        .then(() => console.log('✅ MongoDB connected successfully'))
        .catch(err => {
            console.error('❌ MongoDB connection error:', err);
            console.warn('Continuing without MongoDB — some features may be limited.');
        });
} else {
    console.warn('No ATLAS_URI provided — skipping MongoDB connection');
}

// Routes
app.use('/api/movies', movieRoutes);

// Basic route for testing
app.get('/', (req, res) => {
    res.json({ message: '🎬 Movie API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});