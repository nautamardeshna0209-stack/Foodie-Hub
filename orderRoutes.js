const express = require('express');
const {
  placeOrder,
  myOrders,
  allOrders,
  updateStatus
} = require('../controllers/orderController');
const { verifyToken, allowRoles } = require('../middleware/auth');

const router = express.Router();

router.post('/', verifyToken, allowRoles('customer', 'admin'), placeOrder);
router.get('/me', verifyToken, allowRoles('customer', 'admin'), myOrders);
router.get('/admin/all', verifyToken, allowRoles('admin'), allOrders);
router.patch('/admin/:id/status', verifyToken, allowRoles('admin'), updateStatus);

module.exports = router;
