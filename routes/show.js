const express = require('express');
const router = express.Router();
const Show = require('../models/Show');
const User = require('../models/User');
const auth = require('../middleware/auth');
const mongoose = require('mongoose');

// 发布玩家秀
router.post('/', auth, async (req, res) => {
  const { blindBoxId, content, images } = req.body;
  const show = await Show.create({
    userId: req.user.id,
    blindBoxId,
    content,
    images,
    createdAt: new Date()
  });
  res.send(show);
});

// 获取玩家秀（支持按盲盒ID筛选）
router.get('/', async (req, res) => {
  const { blindBoxId } = req.query;
  let query = {};

  console.log("Backend received blindBoxId query:", blindBoxId);

  if (blindBoxId) {
    // 确保 blindBoxId 是有效的 ObjectId 格式
    if (!mongoose.Types.ObjectId.isValid(blindBoxId)) {
      console.error("Invalid blindBoxId format:", blindBoxId);
      return res.status(400).send('Invalid blindBoxId format');
    }
    query = { blindBoxId: new mongoose.Types.ObjectId(blindBoxId) };
  }
  
  console.log("Backend Mongoose query object:", query);

  const shows = await Show.find(query).populate('userId', 'username');
  
  console.log("Backend query result (shows):", shows);

  res.send(shows);
});

module.exports = router; 