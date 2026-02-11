const express = require('express');
const userModule = require('./modules/user');
const meetingModule = require('./modules/meeting');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());

// health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// routes
app.use('/users', userModule.routes);
app.use('/meetings', meetingModule.routes);

// error handler (must be last)
app.use(errorHandler);

module.exports = app;
