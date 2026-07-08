const Order = require('../models/Order');
const Product = require('../models/Product');
const sendEmail = require('../utils/sendEmail');

const addOrderItems = async (req, res) => {
  try {
    const { items, address, paymentId, paymentMethod = 'COD' } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    // Fetch real prices from DB — never trust client-supplied prices
    const verifiedItems = [];
    for (const { productId, qty } of items) {
      const product = await Product.findById(productId).catch(() => null);
      if (!product) {
        return res.status(404).json({
          message: 'One or more cart items no longer exist. Please clear your cart and add products again.',
          staleCart: true
        });
      }
      verifiedItems.push({ productId, qty, price: product.price });
    }
    const totalAmount = verifiedItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    const order = new Order({
      userId: req.user._id,
      items: verifiedItems,
      totalAmount,
      address,
      paymentId,
      paymentMethod
    });
    const createdOrder = await order.save();

      // Send Order Confirmation Email
    const message = `
        <h2>Order Confirmation</h2>
        <p>Hello ${req.user.name},</p>
        <p>Your order has been successfully placed! Order ID: <strong>${createdOrder._id}</strong></p>
        <p>Total Amount Paid: ₹${totalAmount.toFixed(2)}</p>
        <p>Payment Method: <strong>${paymentMethod === 'COD' ? 'Cash on Delivery' : 'Online Payment'}</strong></p>
        <p>Shipping to: ${address.street}, ${address.city}</p>
      `;

    await sendEmail({
      email: req.user.email,
      subject: 'ShopNest - Order Confirmation',
      message
    });

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate('items.productId', 'name imageUrl');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).populate('userId', 'id name');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const allowed = ['Pending', 'Shipped', 'Delivered'];
    if (!allowed.includes(req.body.status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = req.body.status;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addOrderItems, getMyOrders, getOrders, updateOrderStatus };
