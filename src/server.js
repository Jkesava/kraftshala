require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/database');
require('./modules/user/model/user.model');
require('./modules/meeting/model/meeting.model');

const PORT = process.env.PORT || 3000;

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected');

    await sequelize.sync(); // or use migrations only

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server', error);
  }
};

start();
