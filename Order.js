const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema(
  {
    food_item_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'FoodItem',
      required: true
    },
    name_snapshot: { type: String, required: true },
    price_snapshot: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 }
  },
  {
    _id: true
  }
);

const orderSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    customer_name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['PLACED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'],
      default: 'PLACED'
    },
    total_amount: { type: Number, required: true },
    items: { type: [orderItemSchema], default: [] }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: false }
  }
);

module.exports = mongoose.model('Order', orderSchema);
