const express = require('express');
const {
  listFoods,
  listFoodsAdmin,
  addFood,
  updateFood,
  removeFood
} = require('../controllers/foodController');
const { verifyToken, allowRoles } = require('../middleware/auth');

const router = express.Router();

router.get('/', listFoods);
router.get('/admin/all', verifyToken, allowRoles('admin'), listFoodsAdmin);
router.post('/', verifyToken, allowRoles('admin'), addFood);
router.put('/:id', verifyToken, allowRoles('admin'), updateFood);
router.delete('/:id', verifyToken, allowRoles('admin'), removeFood);

module.exports = router;
