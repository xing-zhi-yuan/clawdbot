import messageHandler from '../handlers/message.js';
import logger from '../config/index.js';

const messageHistory = [];

export const getStatus = (req, res) => {
  res.json({
    success: true,
    status: 'running',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    timestamp: new Date().toISOString()
  });
};

export const sendMessage = async (req, res) => {
  try {
    const { to, content, type } = req.body;

    if (!to || !content) {
      return res.status(400).json({
        success: false,
        error: 'To and content are required'
      });
    }

    const message = {
      id: Date.now().toString(),
      to,
      content,
      type: type || 'text',
      timestamp: new Date().toISOString()
    };

    messageHistory.push(message);

    logger.info(`Message sent to ${to}:`, content);

    res.json({
      success: true,
      message
    });
  } catch (error) {
    logger.error('Send message error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const getMessages = (req, res) => {
  const { limit = 50, offset = 0 } = req.query;

  const messages = messageHistory
    .slice(parseInt(offset), parseInt(offset) + parseInt(limit));

  res.json({
    success: true,
    messages,
    total: messageHistory.length
  });
};

export const addAutoReply = (req, res) => {
  try {
    const { pattern, response } = req.body;

    if (!pattern || !response) {
      return res.status(400).json({
        success: false,
        error: 'Pattern and response are required'
      });
    }

    messageHandler.addAutoReply(pattern, response);

    res.json({
      success: true,
      message: 'Auto reply added successfully'
    });
  } catch (error) {
    logger.error('Add auto reply error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const removeAutoReply = (req, res) => {
  try {
    const { pattern } = req.params;

    messageHandler.removeAutoReply(pattern);

    res.json({
      success: true,
      message: 'Auto reply removed successfully'
    });
  } catch (error) {
    logger.error('Remove auto reply error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
