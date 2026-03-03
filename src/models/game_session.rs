use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use uuid::Uuid;

/// 游戏会话记录（猜谜记录）
#[derive(Debug, Clone, FromRow, Serialize, Deserialize)]
pub struct GameSession {
    pub id: Uuid,
    pub riddle_id: Uuid,
    pub player_name: String,
    pub attempt: String,
    pub is_correct: bool,
    pub created_at: DateTime<Utc>,
}

/// 提交猜谜请求体
#[derive(Debug, Deserialize)]
pub struct GuessRequest {
    pub player_name: Option<String>,
    pub attempt: String,
}

/// 猜谜结果响应
#[derive(Debug, Serialize)]
pub struct GuessResult {
    pub is_correct: bool,
    pub message: String,
    pub answer: Option<String>, // 答错时可选择不返回答案
    pub session_id: Uuid,
}

/// 统计数据（预留，用于日后扩展）
#[allow(dead_code)]
#[derive(Debug, Serialize, FromRow)]
pub struct Stats {
    pub total_riddles: i64,
    pub total_guesses: i64,
    pub correct_guesses: i64,
    pub accuracy_rate: f64,
}
