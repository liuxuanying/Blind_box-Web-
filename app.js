const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

app.use('/api', require('./routes/auth'));
app.use('/api/blindboxes', require('./routes/blindbox'));
app.use('/api/orders', require('./routes/order'));
app.use('/api/shows', require('./routes/show'));

app.get('/', (req, res) => {
  res.send('盲盒抽盒机后端服务已启动');
});

app.listen(3001, () => {
  console.log('Server running on http://localhost:3001');
}); 