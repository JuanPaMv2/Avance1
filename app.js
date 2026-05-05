const express = require('express');
const path = require('path');

const cors = require('cors');
const articleRoutes = require('./routes/articleroutes');

const app = express();

app.use(express.json());

app.use(cors());
app.use('/upload', express.static(path.join(__dirname, 'upload')));
app.use('/api/articles', articleRoutes);
app.use('/articles', articleRoutes);

app.get('/', (req, res) => {

  res.json({ message: 'Servidor OK' });

});

module.exports = app;

