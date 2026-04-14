const mongoose = require('mongoose');
const FoodItem = require('../models/FoodItem');
const Order = require('../models/Order');
const { normalizeDoc } = require('../utils/normalizeDoc');

async function placeOrder(req, res) {
  try {
    const { customer_name, phone, address, items } = req.body;

    if (!customer_name || !phone || !address || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Invalid order payload' });
    }

    let total = 0;
    const processed = [];

    for (const item of items) {
      if (!mongoose.Types.ObjectId.isValid(item.food_item_id)) {
        return res.status(400).json({ message: `Food item ${item.food_item_id} is invalid` });
      }

      const food = await FoodItem.findOne({
        _id: item.food_item_id,
        is_active: true
      }).lean();

      if (!food) {
        return res.status(400).json({ message: `Food item ${item.food_item_id} is unavailable` });
      }

      const quantity = Number(item.quantity);
      if (!quantity || quantity < 1) {
        return res.status(400).json({ message: 'Invalid item quantity' });
      }

      total += food.price * quantity;
      processed.push({ food, quantity });
    }

    const order = await Order.create({
      user_id: req.user.id,
      customer_name: customer_name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      status: 'PLACED',
      total_amount: total,
      items: processed.map((entry) => ({
        food_item_id: entry.food._id,
        name_snapshot: entry.food.name,
        price_snapshot: entry.food.price,
        quantity: entry.quantity
      }))
    });

    return res.status(201).json({
      message: 'Order placed successfully',
      order_id: order.id,
      total_amount: total
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to place order' });
  }
}

async function myOrders(req, res) {
  try {
    const orders = await Order.find({ user_id: req.user.id }).sort({ created_at: -1 }).lean();
    const result = normalizeDoc(orders).map((order) => ({
      ...order,
      items: normalizeDoc(order.items || [])
    }));
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch orders' });
  }
}

async function allOrders(req, res) {
  try {
    const orders = await Order.find()
      .sort({ created_at: -1 })
      .populate({ path: 'user_id', select: 'name email' })
      .lean();

    const result = normalizeDoc(orders).map((order) => ({
      ...order,
      items: normalizeDoc(order.items || [])
    }));

    return res.json(result);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch all orders' });
  }
}

async function updateStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const allowed = ['PLACED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const updated = await Order.findByIdAndUpdate(id, { status }, { new: true }).lean();
    if (!updated) {
      return res.status(404).json({ message: 'Order not found' });
    }
    return res.json(normalizeDoc(updated));
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid order id' });
    }
    return res.status(500).json({ message: 'Failed to update order status' });
  }
}

module.exports = {
  placeOrder,
  myOrders,
  allOrders,
  updateStatus
};
