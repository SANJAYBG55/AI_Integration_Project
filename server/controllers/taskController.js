const { validationResult } = require('express-validator');
const { Task, Tag } = require('../models');
const aiService = require('../services/aiService');
const { Op } = require('sequelize');

// @desc    Get all tasks for user
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
  try {
    const { status, priority, search } = req.query;

    // Build filter
    const where = { user_id: req.userId };

    if (status) {
      where.status = status;
    }

    if (priority) {
      where.priority = priority;
    }

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }

    const tasks = await Task.findAll({
      where,
      include: [{ model: Tag, as: 'tags', through: { attributes: [] } }],
      order: [
        ['status', 'ASC'],
        ['priority', 'DESC'],
        ['due_date', 'ASC'],
        ['created_at', 'DESC']
      ]
    });

    res.json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching tasks'
    });
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
const getTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, user_id: req.userId },
      include: [{ model: Tag, as: 'tags', through: { attributes: [] } }]
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching task'
    });
  }
};

// @desc    Create task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { title, description, priority, due_date, tags } = req.body;

    // Get AI suggestion for the task
    let aiSuggestion = null;
    try {
      aiSuggestion = await aiService.getTaskSuggestion(title, description, due_date);
    } catch (aiError) {
      console.log('AI suggestion unavailable:', aiError.message);
    }

    // Create task
    const task = await Task.create({
      user_id: req.userId,
      title,
      description,
      priority: priority || 'medium',
      due_date,
      ai_suggestion: aiSuggestion
    });

    // Add tags if provided
    if (tags && tags.length > 0) {
      const tagInstances = await Promise.all(
        tags.map(async (tagName) => {
          const [tag] = await Tag.findOrCreate({
            where: { name: tagName.toLowerCase().trim() }
          });
          return tag;
        })
      );
      await task.setTags(tagInstances);
    }

    // Reload with associations
    const taskWithTags = await Task.findByPk(task.id, {
      include: [{ model: Tag, as: 'tags', through: { attributes: [] } }]
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: taskWithTags
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating task'
    });
  }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const task = await Task.findOne({
      where: { id: req.params.id, user_id: req.userId }
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    const { title, description, priority, status, due_date, tags } = req.body;

    // Update task fields
    await task.update({
      title: title || task.title,
      description: description !== undefined ? description : task.description,
      priority: priority || task.priority,
      status: status || task.status,
      due_date: due_date !== undefined ? due_date : task.due_date
    });

    // Update tags if provided
    if (tags !== undefined) {
      const tagInstances = await Promise.all(
        tags.map(async (tagName) => {
          const [tag] = await Tag.findOrCreate({
            where: { name: tagName.toLowerCase().trim() }
          });
          return tag;
        })
      );
      await task.setTags(tagInstances);
    }

    // Reload with associations
    const updatedTask = await Task.findByPk(task.id, {
      include: [{ model: Tag, as: 'tags', through: { attributes: [] } }]
    });

    res.json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating task'
    });
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, user_id: req.userId }
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    await task.destroy();

    res.json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting task'
    });
  }
};

// @desc    Get AI suggestion for task
// @route   POST /api/tasks/:id/ai-suggest
// @access  Private
const getAISuggestion = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, user_id: req.userId }
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    const suggestion = await aiService.getTaskSuggestion(
      task.title,
      task.description,
      task.due_date
    );

    // Update task with new suggestion
    await task.update({ ai_suggestion: suggestion });

    res.json({
      success: true,
      data: { suggestion }
    });
  } catch (error) {
    console.error('AI suggestion error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting AI suggestion'
    });
  }
};

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getAISuggestion
};
