const { sequelize } = require('../config/database');
const User = require('./User');
const Task = require('./Task');
const Note = require('./Note');
const Tag = require('./Tag');

// User - Task Association (One-to-Many)
User.hasMany(Task, {
  foreignKey: 'user_id',
  as: 'tasks',
  onDelete: 'CASCADE'
});
Task.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
});

// User - Note Association (One-to-Many)
User.hasMany(Note, {
  foreignKey: 'user_id',
  as: 'notes',
  onDelete: 'CASCADE'
});
Note.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
});

// Task - Tag Association (Many-to-Many)
Task.belongsToMany(Tag, {
  through: 'task_tags',
  foreignKey: 'task_id',
  otherKey: 'tag_id',
  as: 'tags'
});
Tag.belongsToMany(Task, {
  through: 'task_tags',
  foreignKey: 'tag_id',
  otherKey: 'task_id',
  as: 'tasks'
});

module.exports = {
  sequelize,
  User,
  Task,
  Note,
  Tag
};
