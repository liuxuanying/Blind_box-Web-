const mongoose = require('mongoose');
const BlindBox = require('./models/BlindBox');

mongoose.connect('mongodb://localhost:27017/blindbox', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const blindBoxes = [
  {
    name: '动漫手办盲盒',
    description: '包含多款热门动漫手办，随机抽取一款！',
    price: 59,
    image: 'https://i.postimg.cc/8P8B3CkC/figure.jpg',
    items: [
      { name: 'SSR路飞', rarity: 'SSR', weight: 5 },    // 5% 概率
      { name: 'SR鸣人', rarity: 'SR', weight: 15 },     // 15% 概率
      { name: 'R悟空', rarity: 'R', weight: 30 },       // 30% 概率
      { name: 'N柯南', rarity: 'N', weight: 25 },       // 25% 概率
      { name: 'N初音未来', rarity: 'N', weight: 25 }    // 25% 概率
    ]
  },
  {
    name: '文具盲盒',
    description: '精美文具套装，学习好帮手！',
    price: 29,
    image: 'https://i.postimg.cc/8P8B3CkC/stationery.jpg',
    items: [
      { name: 'SSR限量钢笔', rarity: 'SSR', weight: 3 },   // 3% 概率
      { name: 'SR高级记事本', rarity: 'SR', weight: 12 },  // 12% 概率
      { name: 'R精美橡皮', rarity: 'R', weight: 25 },      // 25% 概率
      { name: 'N普通尺子', rarity: 'N', weight: 30 },      // 30% 概率
      { name: 'N彩色铅笔', rarity: 'N', weight: 30 }       // 30% 概率
    ]
  }
];

async function init() {
  await BlindBox.deleteMany({});
  await BlindBox.insertMany(blindBoxes);
  console.log('盲盒数据初始化完成！');
  mongoose.disconnect();
}

init();