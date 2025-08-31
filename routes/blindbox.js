const express = require('express');
const router = express.Router();
const BlindBox = require('../models/BlindBox');
const Order = require('../models/Order');
const auth = require('../middleware/auth');

// 获取盲盒列表
router.get('/', async (req, res) => {
  const { search } = req.query;
  const query = search ? { name: new RegExp(search, 'i') } : {};
  const boxes = await BlindBox.find(query);
  res.send(boxes);
});

// 获取盲盒详情
router.get('/:id', async (req, res) => {
  const box = await BlindBox.findById(req.params.id);
  if (!box) return res.status(404).send('盲盒不存在');
  res.send(box);
});

// 抽取盲盒
router.post('/:id/draw', auth, async (req, res) => {
  const box = await BlindBox.findById(req.params.id);
  if (!box) return res.status(404).send('盲盒不存在');
  
  // 权重随机抽取
  const totalWeight = box.items.reduce((sum, item) => sum + (item.weight || 1), 0);
  let random = Math.random() * totalWeight;
  
  let selectedItem = null;
  for (const item of box.items) {
    random -= (item.weight || 1);
    if (random <= 0) {
      selectedItem = item;
      break;
    }
  }
  
  const order = await Order.create({
    userId: req.user.id,
    blindBoxId: box._id,
    status: 'completed',
    createdAt: new Date()
  });
  
  res.send({ item: selectedItem, order });
});

module.exports = router; 