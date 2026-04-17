require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Order = require('./models/Order');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB successfully!'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

// Routes
app.post('/api/orders', async (req, res) => {
    try {
        const { items, totalAmount, orderType } = req.body;
        
        const newOrder = new Order({
            items,
            totalAmount,
            orderType: orderType || 'cart_checkout'
        });

        const savedOrder = await newOrder.save();
        res.status(201).json({ success: true, message: 'Order saved successfully', orderId: savedOrder._id });
        console.log(`📦 New Order Saved [${orderType}]:`, savedOrder._id);
    } catch (error) {
        console.error('Error saving order:', error);
        res.status(500).json({ success: false, message: 'Could not save order' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Chronos backend is running' });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
