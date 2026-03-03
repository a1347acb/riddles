# 🏮 猜灯谜后端服务

基于 **Rust + PostgreSQL** 构建的灯谜猜谜后端服务，使用 Axum Web 框架和 SQLx 数据库操作层。

## 技术栈

- **Web 框架**：[Axum](https://github.com/tokio-rs/axum)
- **数据库**：PostgreSQL + [SQLx](https://github.com/launchbadge/sqlx)
- **异步运行时**：Tokio

## 快速开始

### 环境准备

1. 安装 [Rust](https://rustup.rs/)（需要 1.70+）
2. 安装并启动 PostgreSQL
3. 创建数据库：
```sql
CREATE DATABASE riddles_db;
```

### 配置

```bash
cp .env.example .env
# 编辑 .env，填写数据库连接信息
```

`.env` 示例：
```env
DATABASE_URL=postgres://postgres:password@localhost:5432/riddles_db
SERVER_HOST=0.0.0.0
SERVER_PORT=3000
RUST_LOG=info
```

### 运行

```bash
# 安装 sqlx-cli（用于数据库迁移）
cargo install sqlx-cli --no-default-features --features postgres

# 运行数据库迁移（自动建表并插入示例数据）
sqlx migrate run

# 启动服务
cargo run
```

服务启动后访问 `http://localhost:3000`

## API 接口

### 健康检查
```
GET /health
```

### 灯谜管理

| 方法 | 路径 | 说明 |
|------|------|------|
| `GET` | `/api/riddles` | 获取灯谜列表（支持分页和筛选）|
| `GET` | `/api/riddles/random` | 随机获取一道灯谜 |
| `GET` | `/api/riddles/:id` | 获取指定灯谜（不含答案）|
| `POST` | `/api/riddles` | 新增灯谜 |
| `PUT` | `/api/riddles/:id` | 更新灯谜 |
| `DELETE` | `/api/riddles/:id` | 删除灯谜 |

查询参数（`GET /api/riddles`）：`category`、`difficulty`（1-5）、`page`、`page_size`

### 猜谜游戏

| 方法 | 路径 | 说明 |
|------|------|------|
| `POST` | `/api/riddles/:id/guess` | 提交猜谜答案 |
| `GET` | `/api/riddles/:id/hint` | 获取提示 |
| `GET` | `/api/stats` | 猜谜统计数据 |

### 接口示例

```bash
# 随机获取灯谜
curl http://localhost:3000/api/riddles/random

# 新增灯谜
curl -X POST http://localhost:3000/api/riddles \
  -H "Content-Type: application/json" \
  -d '{"riddle":"麻屋子，红帐子，里面住个白胖子","answer":"花生","category":"植物","difficulty":2}'

# 提交猜谜
curl -X POST http://localhost:3000/api/riddles/{id}/guess \
  -H "Content-Type: application/json" \
  -d '{"player_name":"小明","attempt":"花生"}'

# 获取统计
curl http://localhost:3000/api/stats
```

## 项目结构

```
src/
├── main.rs             # 服务入口
├── config.rs           # 配置加载
├── db.rs               # 数据库连接池
├── error.rs            # 统一错误处理
├── models/
│   ├── riddle.rs       # 灯谜数据模型
│   └── game_session.rs # 游戏会话模型
├── handlers/
│   ├── riddles.rs      # 灯谜 CRUD 处理器
│   └── game.rs         # 猜谜游戏处理器
└── routes/
    └── mod.rs          # 路由定义
migrations/
├── 20240101000001_create_riddles.sql      # 灯谜表（含示例数据）
└── 20240101000002_create_game_sessions.sql # 游戏会话表
```
