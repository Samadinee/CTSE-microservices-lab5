let orders = [];
let idCounter = 1;

const getOrders = (req, res) => {
    res.json(orders);
};

const placeOrder = (req, res) => {
    const order = req.body;
    order.id = idCounter++;
    order.status = 'PENDING';
    orders.push(order);
    res.status(201).json(order);
};

const getOrderById = (req, res) => {
    const id = parseInt(req.params.id, 10);
    const order = orders.find((item) => item.id === id);

    if (order) {
        res.json(order);
        return;
    }

    res.status(404).json({ error: 'Order not found' });
};

module.exports = {
    getOrders,
    placeOrder,
    getOrderById,
};
