import logger from '../config/index.js';

class PluginManager {
  constructor() {
    this.plugins = new Map();
    this.hooks = new Map();
  }

  register(plugin) {
    if (!plugin.name || typeof plugin.init !== 'function') {
      throw new Error('Invalid plugin: must have name and init function');
    }

    if (this.plugins.has(plugin.name)) {
      throw new Error(`Plugin ${plugin.name} is already registered`);
    }

    this.plugins.set(plugin.name, plugin);
    plugin.init(this);

    logger.info(`Plugin ${plugin.name} registered successfully`);
    return this;
  }

  unregister(pluginName) {
    const plugin = this.plugins.get(pluginName);
    if (plugin && typeof plugin.destroy === 'function') {
      plugin.destroy();
    }
    this.plugins.delete(pluginName);
    logger.info(`Plugin ${pluginName} unregistered`);
    return this;
  }

  on(event, callback) {
    if (!this.hooks.has(event)) {
      this.hooks.set(event, []);
    }
    this.hooks.get(event).push(callback);
    return this;
  }

  async emit(event, data) {
    const callbacks = this.hooks.get(event);
    if (callbacks) {
      for (const callback of callbacks) {
        try {
          await callback(data);
        } catch (error) {
          logger.error(`Error in hook ${event}:`, error);
        }
      }
    }
  }

  getPlugin(name) {
    return this.plugins.get(name);
  }

  getAllPlugins() {
    return Array.from(this.plugins.values());
  }
}

export default new PluginManager();
