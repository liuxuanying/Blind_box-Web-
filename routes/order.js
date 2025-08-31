const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middleware/auth');

// 获取当前用户订单
router.get('/', auth, async (req, res) => {
  const orders = await Order.find({ userId: req.user.id });
  res.send(orders);
});

module.exports = router; 