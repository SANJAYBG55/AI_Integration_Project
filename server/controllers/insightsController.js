const { Task, Note } = require('../models');
const aiService = require('../services/aiService');
const { Op } = require('sequelize');

// @desc    Get dashboard stats
// @route   GET /api/insights/stats
// @access  Private
const getStats = async (req, res) => {
  try {
    const tasks = await Task.findAll({
      where: { user_id: req.userId }
    });

    const notes = await Note.findAll({
      where: { user_id: req.userId }
    });

    // Calculate stats
    const stats = {
      totalTasks: tasks.length,
      pendingTasks: tasks.filter(t => t.status === 'pending').length,
      inProgressTasks: tasks.filter(t => t.status === 'in_progress').length,
      completedTasks: tasks.filter(t => t.status === 'completed').length,
      totalNotes: notes.length,
      overdueTasks: tasks.filter(t => {
        if (!t.due_date || t.status === 'completed') return false;
        return new Date(t.due_date) < new Date();
      }).length,
      highPriorityTasks: tasks.filter(t => t.priority === 'high' && t.status !== 'completed').length
    };

    // Calculate completion rate
    stats.completionRate = stats.totalTasks > 0
      ? Math.round((stats.completedTasks / stats.totalTasks) * 100)
      : 0;

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching stats'
    });
  }
};

// @desc    Get AI daily insights
// @route   GET /api/insights/daily
// @access  Private
const getDailyInsights = async (req, res) => {
  try {
    const tasks = await Task.findAll({
      where: { user_id: req.userId }
    });

    const notes = await Note.findAll({
      where: { user_id: req.userId }
    });

    const insights = await aiService.getDailyInsights(tasks, notes);

    res.json({
      success: true,
      data: { insights }
    });
  } catch (error) {
    console.error('Get daily insights error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching daily insights'
    });
  }
};

// @desc    Get recent activity
// @route   GET /api/insights/recent
// @access  Private
const getRecentActivity = async (req, res) => {
  try {
    // Get 5 most recent tasks
    const recentTasks = await Task.findAll({
      where: { user_id: req.userId },
      order: [['updated_at', 'DESC']],
      limit: 5
    });

    // Get 5 most recent notes
    const recentNotes = await Note.findAll({
      where: { user_id: req.userId },
      order: [['updated_at', 'DESC']],
      limit: 5
    });

    // Get upcoming tasks (due in next 7 days)
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

    const upcomingTasks = await Task.findAll({
      where: {
        user_id: req.userId,
        status: { [Op.ne]: 'completed' },
        due_date: {
          [Op.between]: [today, nextWeek]
        }
      },
      order: [['due_date', 'ASC']],
      limit: 5
    });

    res.json({
      success: true,
      data: {
        recentTasks,
        recentNotes,
        upcomingTasks
      }
    });
  } catch (error) {
    console.error('Get recent activity error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching recent activity'
    });
  }
};

module.exports = {
  getStats,
  getDailyInsights,
  getRecentActivity
};
