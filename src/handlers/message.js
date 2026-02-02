import logger from '../config/index.js';
import pluginManager from '../plugins/index.js';

class MessageHandler {
  constructor() {
    this.autoReplies = new Map();
  }

  async handleMessage(message) {
    try {
      logger.info('Received message:', message);

      await pluginManager.emit('message:received', message);

      const response = await this.processMessage(message);

      await pluginManager.emit('message:sent', response);

      return response;
    } catch (error) {
      logger.error('Error handling message:', error);
      throw error;
    }
  }

  async processMessage(message) {
    const { content, type } = message;

    if (type === 'text') {
      const autoReply = this.findAutoReply(content);
      if (autoReply) {
        return {
          type: 'text',
          content: autoReply
        };
      }
    }

    return null;
  }

  addAutoReply(pattern, response) {
    this.autoReplies.set(pattern, response);
    logger.info(`Auto reply added for pattern: ${pattern}`);
  }

  removeAutoReply(pattern) {
    this.autoReplies.delete(pattern);
    logger.info(`Auto reply removed for pattern: ${pattern}`);
  }

  findAutoReply(content) {
    for (const [pattern, response] of this.autoReplies) {
      if (content.includes(pattern)) {
        return response;
      }
    }
    return null;
  }

  getAutoReplies() {
    return Array.from(this.autoReplies.entries());
  }
}

export default new MessageHandler();
