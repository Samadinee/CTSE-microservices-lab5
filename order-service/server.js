const express = require('express');
const cors = require('cors');
const {
    getOrders,
    placeOrder,
    getOrderById,
} = require('./controller/orderController');

const app = express();
const PORT = process.env.PORT || 8082;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/orders', getOrders);
app.post('/orders', placeOrder);
app.get('/orders/:id', getOrderById);

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'UP' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Order Service listening on port ${PORT}`);
});
