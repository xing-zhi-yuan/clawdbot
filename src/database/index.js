import { config } from '../config/index.js';

class Database {
  constructor() {
    this.client = null;
    this.type = config.database.type;
  }

  async connect() {
    switch (this.type) {
      case 'mongodb':
        await this.connectMongoDB();
        break;
      case 'postgres':
        await this.connectPostgres();
        break;
      case 'sqlite':
        await this.connectSQLite();
        break;
      default:
        throw new Error(`Unsupported database type: ${this.type}`);
    }
  }

  async connectMongoDB() {
    const mongoose = await import('mongoose');
    await mongoose.default.connect(config.database.mongodb.uri);
    this.client = mongoose.default;
    console.log('Connected to MongoDB');
  }

  async connectPostgres() {
    const { Pool } = await import('pg');
    this.client = new Pool({
      connectionString: config.database.postgres.uri
    });
    await this.client.connect();
    console.log('Connected to PostgreSQL');
  }

  async connectSQLite() {
    const Database = await import('better-sqlite3');
    const dbPath = config.database.sqlite.path;
    this.client = Database.default(dbPath);
    console.log('Connected to SQLite');
  }

  async disconnect() {
    if (this.client) {
      if (this.type === 'mongodb') {
        await this.client.disconnect();
      } else if (this.type === 'postgres') {
        await this.client.end();
      } else if (this.type === 'sqlite') {
        this.client.close();
      }
      console.log('Disconnected from database');
    }
  }

  getClient() {
    return this.client;
  }
}

export default new Database();
