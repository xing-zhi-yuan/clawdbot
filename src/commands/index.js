import logger from '../config/index.js';

class CommandManager {
  constructor() {
    this.commands = new Map();
    this.aliases = new Map();
  }

  register(command) {
    if (!command.name || typeof command.execute !== 'function') {
      throw new Error('Invalid command: must have name and execute function');
    }

    if (this.commands.has(command.name)) {
      throw new Error(`Command ${command.name} is already registered`);
    }

    this.commands.set(command.name, command);

    if (command.aliases) {
      for (const alias of command.aliases) {
        this.aliases.set(alias, command.name);
      }
    }

    logger.info(`Command ${command.name} registered successfully`);
    return this;
  }

  unregister(commandName) {
    const command = this.commands.get(commandName);
    if (command && command.aliases) {
      for (const alias of command.aliases) {
        this.aliases.delete(alias);
      }
    }
    this.commands.delete(commandName);
    logger.info(`Command ${commandName} unregistered`);
    return this;
  }

  async execute(commandName, args, context) {
    const name = this.aliases.get(commandName) || commandName;
    const command = this.commands.get(name);

    if (!command) {
      throw new Error(`Command ${commandName} not found`);
    }

    try {
      return await command.execute(args, context);
    } catch (error) {
      logger.error(`Error executing command ${commandName}:`, error);
      throw error;
    }
  }

  getCommand(name) {
    const commandName = this.aliases.get(name) || name;
    return this.commands.get(commandName);
  }

  getAllCommands() {
    return Array.from(this.commands.values());
  }
}

export default new CommandManager();
