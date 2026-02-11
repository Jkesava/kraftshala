const User = require("../modules/user/model/user.model");
const Meeting = require("../modules/meeting/model/meeting.model");

User.hasMany(Meeting, { foreignKey: "userId", onDelete: "CASCADE" });
Meeting.belongsTo(User, { foreignKey: "userId" });

module.exports = { User, Meeting };

