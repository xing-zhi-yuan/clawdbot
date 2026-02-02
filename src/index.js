import { config } from './config/index.js';
import logger from './config/index.js';
import database from './database/index.js';
import webServer from './server/index.js';
import pluginManager from './plugins/index.js';
import commandManager from './commands/index.js';
import messageHandler from './handlers/message.js';

class ClawdBot {
  constructor() {
    this.isRunning = false;
  }

  async start() {
    try {
      logger.info('Starting ClawdBot...');

      await database.connect();

      webServer.setup();
      await webServer.start();

      this.registerDefaultPlugins();
      this.registerDefaultCommands();
      this.registerDefaultAutoReplies();

      this.isRunning = true;
      logger.info('ClawdBot started successfully!');
    } catch (error) {
      logger.error('Failed to start ClawdBot:', error);
      throw error;
    }
  }

  async stop() {
    try {
      logger.info('Stopping ClawdBot...');

      await webServer.stop();
      await database.disconnect();

      this.isRunning = false;
      logger.info('ClawdBot stopped successfully!');
    } catch (error) {
      logger.error('Failed to stop ClawdBot:', error);
      throw error;
    }
  }

  registerDefaultPlugins() {
    pluginManager.register({
      name: 'logger',
      init: (manager) => {
        manager.on('message:received', (data) => {
          logger.info('Plugin: Message received', data);
        });
        manager.on('message:sent', (data) => {
          logger.info('Plugin: Message sent', data);
        });
      }
    });
  }

  registerDefaultCommands() {
    commandManager.register({
      name: 'help',
      description: 'Show available commands',
      execute: async (args, context) => {
        const commands = commandManager.getAllCommands();
        const helpText = commands
          .map(cmd => `/${cmd.name} - ${cmd.description || 'No description'}`)
          .join('\n');
        return helpText;
      }
    });

    commandManager.register({
      name: 'ping',
      description: 'Check if bot is responding',
      execute: async () => {
        return 'Pong!';
      }
    });

    commandManager.register({
      name: 'status',
      description: 'Show bot status',
      execute: async () => {
        return `Bot is running\nUptime: ${Math.floor(process.uptime())}s\nMemory: ${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`;
      }
    });
  }

  registerDefaultAutoReplies() {
    messageHandler.addAutoReply('你好', '你好！我是 ClawdBot，很高兴为你服务！');
    messageHandler.addAutoReply('hello', 'Hello! I am ClawdBot, nice to meet you!');
    messageHandler.addAutoReply('帮助', '你可以使用 /help 查看所有可用命令');
    messageHandler.addAutoReply('help', 'You can use /help to see all available commands');
  }
}

const bot = new ClawdBot();

process.on('SIGINT', async () => {
  logger.info('Received SIGINT, shutting down gracefully...');
  await bot.stop();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  logger.info('Received SIGTERM, shutting down gracefully...');
  await bot.stop();
  process.exit(0);
});

bot.start().catch((error) => {
  logger.error('Failed to start bot:', error);
  process.exit(1);
});

export default bot;
