const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

// MongoDB কানেকশন (mongo হলো আমাদের ডাটাবেস কন্টেইনারের নাম)
mongoose.connect('mongodb://mongo:27017/mern-test-db')
  .then(() => console.log('✅ MongoDB Connected Successfully!'))
  .catch(err => console.log('❌ MongoDB Connection Error:', err));

app.get('/', (req, res) => {
    res.send('<h1>Hello MERN DevOps!</h1><p>Node.js and MongoDB are running together via Docker Compose.</p>');
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});