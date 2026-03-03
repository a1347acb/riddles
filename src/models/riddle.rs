use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use uuid::Uuid;

/// 灯谜完整数据模型（含答案，用于内部处理）
#[derive(Debug, Clone, FromRow, Serialize, Deserialize)]
pub struct Riddle {
    pub id: Uuid,
    pub riddle: String,
    pub answer: String,
    pub hint: Option<String>,
    pub category: String,
    pub difficulty: i16,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

/// 对外展示的灯谜（不含答案）
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RiddlePublic {
    pub id: Uuid,
    pub riddle: String,
    pub category: String,
    pub difficulty: i16,
    pub created_at: DateTime<Utc>,
}

impl From<Riddle> for RiddlePublic {
    fn from(r: Riddle) -> Self {
        RiddlePublic {
            id: r.id,
            riddle: r.riddle,
            category: r.category,
            difficulty: r.difficulty,
            created_at: r.created_at,
        }
    }
}

/// 创建灯谜请求体
#[derive(Debug, Deserialize)]
pub struct CreateRiddleRequest {
    pub riddle: String,
    pub answer: String,
    pub hint: Option<String>,
    pub category: Option<String>,
    pub difficulty: Option<i16>,
}

/// 更新灯谜请求体
#[derive(Debug, Deserialize)]
pub struct UpdateRiddleRequest {
    pub riddle: Option<String>,
    pub answer: Option<String>,
    pub hint: Option<String>,
    pub category: Option<String>,
    pub difficulty: Option<i16>,
}

/// 灯谜列表查询参数
#[derive(Debug, Deserialize)]
pub struct RiddleQuery {
    pub category: Option<String>,
    pub difficulty: Option<i16>,
    pub page: Option<i64>,
    pub page_size: Option<i64>,
}

impl RiddleQuery {
    pub fn offset(&self) -> i64 {
        let page = self.page.unwrap_or(1).max(1);
        let size = self.page_size();
        (page - 1) * size
    }

    pub fn page_size(&self) -> i64 {
        self.page_size.unwrap_or(10).clamp(1, 100)
    }
}
