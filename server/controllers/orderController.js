import Order from '../models/Order.js';
import Product from '../models/Product.js';

// Create order
export const createOrder = async (req, res) => {
  try {
    let { items, totalAmount, shippingAddress, paymentMethod } = req.body;

    console.log('Creating order with:', { items, totalAmount, itemsLength: items?.length });
    console.log('Items detail:', JSON.stringify(items, null, 2));
    
    // Verify each item has a price
    items.forEach((item, idx) => {
      console.log(`Item ${idx}:`, { productId: item.productId, name: item.name, price: item.price, quantity: item.quantity });
    });

    // Calculate total from items if not provided or is 0
    if (!totalAmount || totalAmount === 0) {
      totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      console.log('Calculated totalAmount from items:', totalAmount);
    }

    const order = new Order({
      userId: req.user.id,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod,
    });

    console.log('Order object before save:', JSON.stringify(order, null, 2));

    const savedOrder = await order.save();
    
    console.log('Order saved successfully. Items in DB:', JSON.stringify(savedOrder.items, null, 2));
    
    // Update product stock for each item in the order
    for (const item of items) {
      await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { stock: -item.quantity } },
        { new: true }
      );
      console.log(`Decreased stock for product ${item.productId} by ${item.quantity}`);
    }
    
    console.log('Order saved with totalAmount:', savedOrder.totalAmount);
    res.status(201).json(savedOrder);
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(400).json({ message: error.message });
  }
};

// Get user orders
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).populate(
      'items.productId'
    );
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get order by ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      'items.productId'
    );
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if user owns this order
    if (order.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update order status (admin only)
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
