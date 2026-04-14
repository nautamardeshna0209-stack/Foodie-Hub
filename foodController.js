const FoodItem = require('../models/FoodItem');
const { normalizeDoc } = require('../utils/normalizeDoc');

async function listFoods(req, res) {
  try {
    const foods = await FoodItem.find({ is_active: true }).sort({ created_at: -1 }).lean();
    return res.json(normalizeDoc(foods));
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch food items' });
  }
}

async function listFoodsAdmin(req, res) {
  try {
    const foods = await FoodItem.find().sort({ created_at: -1 }).lean();
    return res.json(normalizeDoc(foods));
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch food items' });
  }
}

async function addFood(req, res) {
  try {
    const { name, description, price, category, image_url } = req.body;
    const cleanName = name?.trim();
    const cleanDescription = description?.trim();
    const cleanCategory = category?.trim();
    const cleanPrice = Number(price);

    if (!cleanName || !cleanDescription || !cleanPrice || !cleanCategory || cleanPrice <= 0) {
      return res.status(400).json({ message: 'All required fields must be filled' });
    }

    const duplicate = await FoodItem.findOne({
      name: { $regex: new RegExp(`^${cleanName}$`, 'i') }
    }).lean();
    if (duplicate) {
      return res.status(409).json({ message: 'Food item already exists in menu' });
    }

    const food = await FoodItem.create({
      name: cleanName,
      description: cleanDescription,
      price: cleanPrice,
      category: cleanCategory,
      image_url: image_url || ''
    });
    return res.status(201).json(normalizeDoc(food.toObject()));
  } catch (error) {
    return res.status(500).json({ message: 'Failed to add food item' });
  }
}

async function updateFood(req, res) {
  try {
    const { id } = req.params;
    const { name, description, price, category, image_url, is_active } = req.body;
    const cleanName = name?.trim();
    const cleanDescription = description?.trim();
    const cleanCategory = category?.trim();
    const cleanPrice = Number(price);

    if (!cleanName || !cleanDescription || !cleanPrice || !cleanCategory || cleanPrice <= 0) {
      return res.status(400).json({ message: 'All required fields must be filled' });
    }

    const duplicate = await FoodItem.findOne({
      _id: { $ne: id },
      name: { $regex: new RegExp(`^${cleanName}$`, 'i') }
    }).lean();
    if (duplicate) {
      return res.status(409).json({ message: 'Food item already exists in menu' });
    }

    const food = await FoodItem.findByIdAndUpdate(
      id,
      {
        name: cleanName,
        description: cleanDescription,
        price: cleanPrice,
        category: cleanCategory,
        image_url: image_url || '',
        is_active: Boolean(is_active)
      },
      { new: true }
    ).lean();

    if (!food) {
      return res.status(404).json({ message: 'Food item not found' });
    }
    return res.json(normalizeDoc(food));
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid food id' });
    }
    return res.status(500).json({ message: 'Failed to update food item' });
  }
}

async function removeFood(req, res) {
  try {
    const { id } = req.params;
    const deleted = await FoodItem.findByIdAndDelete(id).lean();
    if (!deleted) {
      return res.status(404).json({ message: 'Food item not found' });
    }
    return res.json({ message: 'Food item removed' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid food id' });
    }
    return res.status(500).json({ message: 'Failed to delete food item' });
  }
}

module.exports = {
  listFoods,
  listFoodsAdmin,
  addFood,
  updateFood,
  removeFood
};
