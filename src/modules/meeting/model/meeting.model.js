const { DataTypes } = require('sequelize');
const sequelize = require('../../../config/database');

const Meeting = sequelize.define('Meeting', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'title is required' }
    }
  },
  startTime: {
    type: DataTypes.DATE,
    allowNull: false
  },
  endTime: {
    type: DataTypes.DATE,
    allowNull: false
  }
}, {
  tableName: 'meetings',
  timestamps: true,
  indexes: [
    { fields: ['userId', 'startTime'] }
  ]
});

module.exports = Meeting;
