const { DataTypes } = require('sequelize');
const sequelize = require('../../../config/database');
const User = require('../../user/model/user.model');

const Meeting = sequelize.define(
  'Meeting',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    startTime: {
      type: DataTypes.DATE,
      allowNull: false
    },
    endTime: {
      type: DataTypes.DATE,
      allowNull: false
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      }
    }
  },
  {
    tableName: 'Meetings',
    indexes: [
      { fields: ['userId', 'startTime'] },
      { fields: ['startTime', 'endTime'] }
    ]
  }
);

// Associations
User.hasMany(Meeting, { foreignKey: 'userId' });
Meeting.belongsTo(User, { foreignKey: 'userId' });

module.exports = Meeting;
