require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/database');
const User = require('./modules/user/model/user.model');
const Meeting = require('./modules/meeting/model/meeting.model');

// set up associations
User.hasMany(Meeting, { foreignKey: 'userId' });
Meeting.belongsTo(User, { foreignKey: 'userId' });

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('DB connected');

    // sync in dev; in real use, rely on migrations
    await sequelize.sync();
    console.log('Models synchronized');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Unable to start server:', err);
    process.exit(1);
  }
}

start();
