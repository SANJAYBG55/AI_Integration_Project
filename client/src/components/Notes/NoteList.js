import React, { useState, useEffect } from 'react';
import { notesAPI } from '../../services/api';
import toast from 'react-hot-toast';

const NoteList = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchNotes();
  }, [searchQuery]);

  const fetchNotes = async () => {
    try {
      const params = {};
      if (searchQuery) params.search = searchQuery;

      const response = await notesAPI.getAll(params);
      setNotes(response.data.data);
    } catch (error) {
      toast.error('Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingNote(null);
    setShowModal(true);
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;

    try {
      await notesAPI.delete(id);
      toast.success('Note deleted');
      fetchNotes();
    } catch (error) {
      toast.error('Failed to delete note');
    }
  };

  const handleSummarize = async (note) => {
    try {
      toast.loading('Generating AI summary...', { id: 'summarize' });
      const response = await notesAPI.summarize(note.id);
      
      // Update the note in the local state immediately
      setNotes(prevNotes => 
        prevNotes.map(n => 
          n.id === note.id 
            ? { ...n, ai_summary: response.data.data.summary }
            : n
        )
      );
      
      toast.success('Summary generated!', { id: 'summarize' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to summarize', { id: 'summarize' });
    }
  };

  const handleSave = async (noteData) => {
    try {
      if (editingNote) {
        // Check if content changed
        const contentChanged = editingNote.content !== noteData.content;
        
        await notesAPI.update(editingNote.id, noteData);
        toast.success('Note updated');
        
        // Refresh notes list to get updated data
        await fetchNotes();
        
        // If content changed, show info about clearing summary
        if (contentChanged && editingNote.ai_summary) {
          toast('AI summary cleared - click 🤖 to regenerate', { 
            icon: 'ℹ️',
            duration: 3000 
          });
        }
      } else {
        await notesAPI.create(noteData);
        toast.success('Note created');
        await fetchNotes();
      }
      setShowModal(false);
    } catch (error) {
      console.error('Save error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to save note';
      toast.error(errorMessage);
      throw error; // Re-throw so modal can handle it
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4 sm:mb-0">Notes</h1>
        <button onClick={handleCreate} className="btn-primary">
          + New Note
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input max-w-md"
        />
      </div>

      {/* Notes Grid */}
      {notes.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm">
          <p className="text-gray-500">No notes found. Create your first note!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onSummarize={handleSummarize}
            />
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <NoteModal
          note={editingNote}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

// Note Card Component
const NoteCard = ({ note, onEdit, onDelete, onSummarize }) => {
  const [expanded, setExpanded] = useState(false);

  const truncateText = (text, maxLength) => {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 card-hover flex flex-col">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900 flex-1">{note.title}</h3>
        <div className="flex gap-1 ml-2">
          <button
            onClick={() => onSummarize(note)}
            className="p-1.5 text-primary-600 hover:bg-primary-50 rounded"
            title="AI Summarize"
          >
            🤖
          </button>
          <button
            onClick={() => onEdit(note)}
            className="p-1.5 text-gray-600 hover:bg-gray-100 rounded"
            title="Edit"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="p-1.5 text-red-600 hover:bg-red-50 rounded"
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>

      {note.content && (
        <div className="flex-1 mb-3">
          <p className="text-gray-600 text-sm whitespace-pre-wrap">
            {expanded ? note.content : truncateText(note.content, 150)}
          </p>
          {note.content.length > 150 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-primary-600 text-sm mt-1 hover:underline"
            >
              {expanded ? 'Show less' : 'Show more'}
            </button>
          )}
        </div>
      )}

      {note.ai_summary && (
        <div className="mt-3 p-3 bg-primary-50 rounded-lg">
          <p className="text-xs text-primary-600 font-medium mb-1">AI Summary:</p>
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{note.ai_summary}</p>
        </div>
      )}

      <div className="mt-auto pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          Updated: {new Date(note.updated_at).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

// Note Modal Component
const NoteModal = ({ note, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    title: note?.title || '',
    content: note?.content || ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      toast.error('Title is required');
      return;
    }
    
    setLoading(true);
    try {
      await onSave(formData);
      // Modal will be closed by parent component on success
    } catch (error) {
      // Error already handled by parent, just stop loading
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {note ? 'Edit Note' : 'New Note'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="input"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Content
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows="10"
                className="input font-mono text-sm"
                placeholder="Write your note here..."
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
              >
                {loading ? 'Saving...' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NoteList;
