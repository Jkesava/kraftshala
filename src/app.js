const express = require('express');
const errorHandler = require('./middlewares/errorHandler');
const userModule = require('./modules/user');
const meetingModule = require('./modules/meeting');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

app.use('/users', userModule.routes);
app.use('/meetings', meetingModule.routes);

app.use(errorHandler);

module.exports = app;
