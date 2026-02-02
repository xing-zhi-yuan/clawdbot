# ClawdBot

一个功能强大的微信机器人，支持插件系统、Web 管理界面和 API 接口。

## 功能特性

- 🤖 **微信机器人**：完整的微信机器人功能
- 🔌 **插件系统**：灵活的插件架构，轻松扩展功能
- 💾 **多数据库支持**：支持 MongoDB、PostgreSQL、SQLite
- 🌐 **Web 管理界面**：直观的 Web 管理面板
- 🔐 **API 接口**：完整的 RESTful API
- ⚡ **命令系统**：强大的命令处理系统
- 💬 **自动回复**：智能自动回复功能
- 📊 **消息历史**：完整的消息记录和查询

## 快速开始

### 安装依赖

```bash
npm install
```

### 配置环境变量

复制 `.env.example` 到 `.env` 并配置相关参数：

```bash
cp .env.example .env
```

编辑 `.env` 文件，配置数据库、微信 API 等参数。

### 启动项目

```bash
npm start
```

开发模式（支持热重载）：

```bash
npm run dev
```

### 访问 Web 管理界面

启动后访问 `http://localhost:3000` 即可使用 Web 管理界面。

## 项目结构

```
clawdbot/
├── src/
│   ├── config/          # 配置文件
│   ├── database/        # 数据库连接
│   ├── plugins/         # 插件系统
│   ├── commands/        # 命令系统
│   ├── handlers/        # 消息处理器
│   ├── server/          # Web 服务器
│   ├── routes/          # API 路由
│   ├── controllers/     # 控制器
│   ├── middleware/      # 中间件
│   └── index.js         # 入口文件
├── public/              # 静态文件
├── logs/                # 日志文件
├── data/                # 数据文件
├── tests/               # 测试文件
├── package.json
├── .env.example
└── README.md
```

## API 文档

### 认证

#### 注册

```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "admin",
  "password": "password123"
}
```

#### 登录

```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "password123"
}
```

### 机器人

#### 获取状态

```http
GET /api/bot/status
Authorization: Bearer <token>
```

#### 发送消息

```http
POST /api/bot/send
Authorization: Bearer <token>
Content-Type: application/json

{
  "to": "user_id",
  "type": "text",
  "content": "Hello World"
}
```

#### 获取消息历史

```http
GET /api/bot/messages?limit=50&offset=0
Authorization: Bearer <token>
```

#### 添加自动回复

```http
POST /api/bot/auto-reply
Authorization: Bearer <token>
Content-Type: application/json

{
  "pattern": "你好",
  "response": "你好！我是 ClawdBot"
}
```

#### 删除自动回复

```http
DELETE /api/bot/auto-reply/:pattern
Authorization: Bearer <token>
```

## 插件开发

创建一个新插件：

```javascript
import pluginManager from '../plugins/index.js';

pluginManager.register({
  name: 'my-plugin',
  init: (manager) => {
    manager.on('message:received', (data) => {
      console.log('Message received:', data);
    });
  },
  destroy: () => {
    console.log('Plugin destroyed');
  }
});
```

## 命令开发

创建一个新命令：

```javascript
import commandManager from '../commands/index.js';

commandManager.register({
  name: 'mycommand',
  description: 'My custom command',
  aliases: ['mc', 'mycmd'],
  execute: async (args, context) => {
    return 'Command executed!';
  }
});
```

## 数据库配置

### MongoDB

```env
DATABASE_TYPE=mongodb
MONGODB_URI=mongodb://localhost:27017/clawdbot
```

### PostgreSQL

```env
DATABASE_TYPE=postgres
POSTGRES_URI=postgresql://user:password@localhost:5432/clawdbot
```

### SQLite

```env
DATABASE_TYPE=sqlite
SQLITE_PATH=./data/clawdbot.db
```

## 微信配置

在 `.env` 文件中配置微信相关参数：

```env
WECHAT_APP_ID=your-wechat-app-id
WECHAT_APP_SECRET=your-wechat-app-secret
WECHAT_TOKEN=your-wechat-token
WECHAT_AES_KEY=your-wechat-aes-key
```

## 默认命令

- `/help` - 显示所有可用命令
- `/ping` - 检查机器人是否响应
- `/status` - 显示机器人状态

## 默认自动回复

- "你好" → "你好！我是 ClawdBot，很高兴为你服务！"
- "hello" → "Hello! I am ClawdBot, nice to meet you!"
- "帮助" → "你可以使用 /help 查看所有可用命令"
- "help" → "You can use /help to see all available commands"

## 开发

### 运行测试

```bash
npm test
```

### 代码检查

```bash
npm run lint
```

### 代码格式化

```bash
npm run format
```

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

## 联系方式

如有问题或建议，请提交 Issue。
