const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/User');
const FoodItem = require('../models/FoodItem');

const seedItems = [
  ['Classic Veg Burger', 'Soft bun, crispy patty, lettuce, and house sauce.', 129, 'Burger', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80'],
  ['Paneer Tikka Wrap', 'Smoky paneer with mint mayo in wheat wrap.', 159, 'Wrap', 'https://images.unsplash.com/photo-1530469912745-a215c6b256ea?auto=format&fit=crop&w=600&q=80'],
  ['Masala Fries', 'Spiced potato fries with peri-peri seasoning.', 99, 'Sides', 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80'],
  ['Chocolate Shake', 'Cold chocolate shake topped with choco chips.', 119, 'Beverage', 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80'],
  ['Margherita Pizza', 'Classic thin crust pizza with mozzarella and basil.', 249, 'Pizza', 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=600&q=80'],
  ['Farmhouse Pizza', 'Loaded pizza with onion, capsicum, tomato, and corn.', 289, 'Pizza', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80'],
  ['Veg Momos', 'Steamed dumplings served with spicy chutney.', 149, 'Snacks', 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80'],
  ['Cold Coffee', 'Chilled coffee blend with cream and ice.', 129, 'Beverage', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80']
];

async function initMongo() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/foodiehub';
  await mongoose.connect(mongoUri);

  const allFoods = await FoodItem.find().sort({ created_at: 1 }).lean();
  const seenNames = new Set();
  const duplicatesToDelete = [];

  for (const food of allFoods) {
    const key = food.name.trim().toLowerCase();
    if (seenNames.has(key)) {
      duplicatesToDelete.push(food._id);
    } else {
      seenNames.add(key);
    }
  }

  if (duplicatesToDelete.length > 0) {
    await FoodItem.deleteMany({ _id: { $in: duplicatesToDelete } });
  }

  for (const [name, description, price, category, image_url] of seedItems) {
    const exists = await FoodItem.findOne({
      name: { $regex: new RegExp(`^${name}$`, 'i') }
    }).lean();
    if (!exists) {
      await FoodItem.create({
        name,
        description,
        price,
        category,
        image_url
      });
    }
  }

  await FoodItem.updateMany(
    { name: 'Veg Momos' },
    {
      $set: {
        image_url:
          'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80'
      }
    }
  );

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@foodiehub.com').toLowerCase().trim();
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const adminHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123', 10);
    await User.create({
      name: 'System Admin',
      email: adminEmail,
      password_hash: adminHash,
      role: 'admin'
    });
  }
}

module.exports = initMongo;
