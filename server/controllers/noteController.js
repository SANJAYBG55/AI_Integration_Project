const { validationResult } = require('express-validator');
const { Note } = require('../models');
const aiService = require('../services/aiService');
const { Op } = require('sequelize');

// @desc    Get all notes for user
// @route   GET /api/notes
// @access  Private
const getNotes = async (req, res) => {
  try {
    const { search } = req.query;

    // Build filter
    const where = { user_id: req.userId };

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { content: { [Op.like]: `%${search}%` } }
      ];
    }

    const notes = await Note.findAll({
      where,
      order: [['updated_at', 'DESC']]
    });

    res.json({
      success: true,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching notes'
    });
  }
};

// @desc    Get single note
// @route   GET /api/notes/:id
// @access  Private
const getNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      where: { id: req.params.id, user_id: req.userId }
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    res.json({
      success: true,
      data: note
    });
  } catch (error) {
    console.error('Get note error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching note'
    });
  }
};

// @desc    Create note
// @route   POST /api/notes
// @access  Private
const createNote = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { title, content } = req.body;

    const note = await Note.create({
      user_id: req.userId,
      title,
      content
    });

    res.status(201).json({
      success: true,
      message: 'Note created successfully',
      data: note
    });
  } catch (error) {
    console.error('Create note error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating note'
    });
  }
};

// @desc    Update note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const note = await Note.findOne({
      where: { id: req.params.id, user_id: req.userId }
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    const { title, content } = req.body;

    // Check if content changed - if yes, clear old AI summary
    const contentChanged = content !== undefined && content !== note.content;
    
    await note.update({
      title: title || note.title,
      content: content !== undefined ? content : note.content,
      ai_summary: contentChanged ? null : note.ai_summary  // Clear summary if content changed
    });

    res.json({
      success: true,
      message: 'Note updated successfully',
      data: note
    });
  } catch (error) {
    console.error('Update note error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating note'
    });
  }
};

// @desc    Delete note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      where: { id: req.params.id, user_id: req.userId }
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    await note.destroy();

    res.json({
      success: true,
      message: 'Note deleted successfully'
    });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting note'
    });
  }
};

// @desc    Summarize note with AI
// @route   POST /api/notes/:id/summarize
// @access  Private
const summarizeNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      where: { id: req.params.id, user_id: req.userId }
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    if (!note.content || note.content.trim().length < 50) {
      return res.status(400).json({
        success: false,
        message: 'Note content is too short to summarize'
      });
    }

    const summary = await aiService.summarizeNote(note.content);

    // Update note with summary
    await note.update({ ai_summary: summary });

    res.json({
      success: true,
      data: { summary }
    });
  } catch (error) {
    console.error('Summarize note error:', error);
    res.status(500).json({
      success: false,
      message: 'Error summarizing note'
    });
  }
};

module.exports = {
  getNotes,
  getNote,
  createNote,
  updateNote,
  deleteNote,
  summarizeNote
};
