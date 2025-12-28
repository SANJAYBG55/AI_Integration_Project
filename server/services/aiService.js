const OpenAI = require('openai');

// Initialize OpenAI client (will use mock if no API key)
let openai = null;

if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}

// Mock AI responses for when API key is not available
const mockResponses = {
  taskSuggestion: (title, dueDate) => {
    const suggestions = [
      `Focus on completing "${title}" by breaking it into smaller steps.`,
      `Consider setting milestones for "${title}" to track progress.`,
      `Prioritize this task based on its deadline and importance.`,
      `Start with the most challenging part of "${title}" first.`,
      `Allocate dedicated time blocks to work on "${title}".`
    ];
    const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];

    if (dueDate) {
      const due = new Date(dueDate);
      const today = new Date();
      const daysLeft = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

      if (daysLeft < 0) {
        return `OVERDUE: ${randomSuggestion} This task is past its deadline!`;
      } else if (daysLeft === 0) {
        return `URGENT: ${randomSuggestion} Due today!`;
      } else if (daysLeft <= 3) {
        return `HIGH PRIORITY: ${randomSuggestion} Only ${daysLeft} days left.`;
      }
    }
    return randomSuggestion;
  },

  noteSummary: (content) => {
    // Enhanced mock summarization
    const words = content.split(/\s+/).filter(w => w.length > 0);
    const wordCount = words.length;

    if (wordCount <= 20) {
      return `Key Point: ${content}`;
    }

    // Extract sentences
    const sentences = content.match(/[^.!?]+[.!?]+/g) || [content.split('\n').filter(s => s.trim())];
    
    if (sentences.length === 0) {
      return `Summary: ${content.substring(0, 200)}${content.length > 200 ? '...' : ''}`;
    }

    // Create intelligent summary
    const summaryPoints = [];
    
    // Take first sentence as main point
    if (sentences[0]) {
      summaryPoints.push(`📌 Main Point: ${sentences[0].trim()}`);
    }
    
    // Add key middle points
    if (sentences.length > 2) {
      const middleIndex = Math.floor(sentences.length / 2);
      summaryPoints.push(`🔑 Key Detail: ${sentences[middleIndex].trim()}`);
    }
    
    // Add conclusion or last important point
    if (sentences.length > 1) {
      summaryPoints.push(`✅ Conclusion: ${sentences[sentences.length - 1].trim()}`);
    }

    // Add word count info
    const readingTime = Math.ceil(wordCount / 200); // Average reading speed
    summaryPoints.push(`\n📊 ${wordCount} words • ~${readingTime} min read`);

    return summaryPoints.join('\n\n');
  },

  dailyInsights: (tasks) => {
    const pending = tasks.filter(t => t.status === 'pending').length;
    const inProgress = tasks.filter(t => t.status === 'in_progress').length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const overdue = tasks.filter(t => {
      if (!t.due_date) return false;
      return new Date(t.due_date) < new Date() && t.status !== 'completed';
    }).length;

    let insights = [];
    insights.push(`You have ${pending} pending tasks and ${inProgress} in progress.`);

    if (completed > 0) {
      insights.push(`Great job! You've completed ${completed} tasks.`);
    }

    if (overdue > 0) {
      insights.push(`Warning: ${overdue} tasks are overdue and need attention.`);
    }

    const highPriority = tasks.filter(t => t.priority === 'high' && t.status !== 'completed');
    if (highPriority.length > 0) {
      insights.push(`Focus on your ${highPriority.length} high-priority tasks today.`);
    }

    return insights.join('\n');
  }
};

// Get task suggestion using AI
const getTaskSuggestion = async (title, description, dueDate) => {
  // Use mock if no OpenAI client
  if (!openai) {
    return mockResponses.taskSuggestion(title, dueDate);
  }

  try {
    const prompt = `You are a productivity assistant. Give a brief, actionable suggestion for completing this task:

Task: ${title}
${description ? `Description: ${description}` : ''}
${dueDate ? `Due Date: ${dueDate}` : ''}

Provide a 1-2 sentence practical suggestion to help complete this task efficiently.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 100,
      temperature: 0.7
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('OpenAI API error:', error.message);
    // Fallback to mock response
    return mockResponses.taskSuggestion(title, dueDate);
  }
};

// Summarize note using AI
const summarizeNote = async (content) => {
  // Use mock if no OpenAI client
  if (!openai) {
    return mockResponses.noteSummary(content);
  }

  try {
    const prompt = `Summarize the following note into 3-5 bullet points. Be concise and capture the key information:

${content}

Provide the summary as bullet points.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 200,
      temperature: 0.5
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('OpenAI API error:', error.message);
    // Fallback to mock response
    return mockResponses.noteSummary(content);
  }
};

// Get daily productivity insights
const getDailyInsights = async (tasks, notes) => {
  // Use mock if no OpenAI client
  if (!openai) {
    return mockResponses.dailyInsights(tasks);
  }

  try {
    const taskSummary = tasks.map(t => ({
      title: t.title,
      status: t.status,
      priority: t.priority,
      dueDate: t.due_date
    }));

    const prompt = `As a productivity coach, analyze this user's tasks and provide 3-4 brief, actionable insights for their day:

Tasks: ${JSON.stringify(taskSummary)}
Total Notes: ${notes.length}

Provide personalized productivity tips based on their current workload.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 200,
      temperature: 0.7
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('OpenAI API error:', error.message);
    // Fallback to mock response
    return mockResponses.dailyInsights(tasks);
  }
};

module.exports = {
  getTaskSuggestion,
  summarizeNote,
  getDailyInsights
};
