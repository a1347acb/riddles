use axum::{
    extract::{Path, Query, State},
    Json,
};
use serde_json::{json, Value};
use sqlx::PgPool;
use uuid::Uuid;

use crate::{
    error::{AppError, AppResult},
    models::riddle::{
        CreateRiddleRequest, Riddle, RiddlePublic, RiddleQuery, UpdateRiddleRequest,
    },
};

/// GET /api/riddles - 获取灯谜列表（不含答案，支持分页和筛选）
pub async fn list_riddles(
    State(pool): State<PgPool>,
    Query(params): Query<RiddleQuery>,
) -> AppResult<Json<Value>> {
    let offset = params.offset();
    let limit = params.page_size();

    let riddles: Vec<Riddle> = match (&params.category, params.difficulty) {
        (Some(cat), Some(diff)) => {
            sqlx::query_as(
                "SELECT * FROM riddles WHERE category = $1 AND difficulty = $2 ORDER BY created_at DESC LIMIT $3 OFFSET $4",
            )
            .bind(cat)
            .bind(diff)
            .bind(limit)
            .bind(offset)
            .fetch_all(&pool)
            .await?
        }
        (Some(cat), None) => {
            sqlx::query_as(
                "SELECT * FROM riddles WHERE category = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3",
            )
            .bind(cat)
            .bind(limit)
            .bind(offset)
            .fetch_all(&pool)
            .await?
        }
        (None, Some(diff)) => {
            sqlx::query_as(
                "SELECT * FROM riddles WHERE difficulty = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3",
            )
            .bind(diff)
            .bind(limit)
            .bind(offset)
            .fetch_all(&pool)
            .await?
        }
        (None, None) => {
            sqlx::query_as(
                "SELECT * FROM riddles ORDER BY created_at DESC LIMIT $1 OFFSET $2",
            )
            .bind(limit)
            .bind(offset)
            .fetch_all(&pool)
            .await?
        }
    };

    let total: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM riddles")
        .fetch_one(&pool)
        .await?;

    let public_riddles: Vec<RiddlePublic> = riddles.into_iter().map(RiddlePublic::from).collect();

    Ok(Json(json!({
        "success": true,
        "data": public_riddles,
        "pagination": {
            "total": total,
            "page": params.page.unwrap_or(1),
            "page_size": limit,
        }
    })))
}

/// GET /api/riddles/random - 随机获取一道灯谜（不含答案）
pub async fn get_random_riddle(State(pool): State<PgPool>) -> AppResult<Json<Value>> {
    let riddle: Option<Riddle> =
        sqlx::query_as("SELECT * FROM riddles ORDER BY RANDOM() LIMIT 1")
            .fetch_optional(&pool)
            .await?;

    match riddle {
        Some(r) => {
            let public: RiddlePublic = r.into();
            Ok(Json(json!({ "success": true, "data": public })))
        }
        None => Err(AppError::NotFound("暂无灯谜数据".to_string())),
    }
}

/// GET /api/riddles/:id - 获取指定灯谜（不含答案）
pub async fn get_riddle(
    State(pool): State<PgPool>,
    Path(id): Path<Uuid>,
) -> AppResult<Json<Value>> {
    let riddle: Option<Riddle> =
        sqlx::query_as("SELECT * FROM riddles WHERE id = $1")
            .bind(id)
            .fetch_optional(&pool)
            .await?;

    match riddle {
        Some(r) => {
            let public: RiddlePublic = r.into();
            Ok(Json(json!({ "success": true, "data": public })))
        }
        None => Err(AppError::NotFound(format!("灯谜 {} 不存在", id))),
    }
}

/// POST /api/riddles - 创建灯谜
pub async fn create_riddle(
    State(pool): State<PgPool>,
    Json(req): Json<CreateRiddleRequest>,
) -> AppResult<Json<Value>> {
    if req.riddle.trim().is_empty() {
        return Err(AppError::BadRequest("谜面不能为空".to_string()));
    }
    if req.answer.trim().is_empty() {
        return Err(AppError::BadRequest("谜底不能为空".to_string()));
    }
    let difficulty = req.difficulty.unwrap_or(1);
    if !(1..=5).contains(&difficulty) {
        return Err(AppError::BadRequest("难度必须在 1-5 之间".to_string()));
    }

    let category = req.category.as_deref().unwrap_or("其他").to_string();
    let riddle: Riddle = sqlx::query_as(
        r#"INSERT INTO riddles (riddle, answer, hint, category, difficulty)
           VALUES ($1, $2, $3, $4, $5)
           RETURNING *"#,
    )
    .bind(req.riddle.trim())
    .bind(req.answer.trim())
    .bind(req.hint.as_deref().map(str::trim))
    .bind(category)
    .bind(difficulty)
    .fetch_one(&pool)
    .await?;

    Ok(Json(json!({ "success": true, "data": riddle })))
}

/// PUT /api/riddles/:id - 更新灯谜
pub async fn update_riddle(
    State(pool): State<PgPool>,
    Path(id): Path<Uuid>,
    Json(req): Json<UpdateRiddleRequest>,
) -> AppResult<Json<Value>> {
    let existing: Option<Riddle> =
        sqlx::query_as("SELECT * FROM riddles WHERE id = $1")
            .bind(id)
            .fetch_optional(&pool)
            .await?;

    let existing = existing.ok_or_else(|| AppError::NotFound(format!("灯谜 {} 不存在", id)))?;

    let riddle_text = req.riddle.as_deref().unwrap_or(&existing.riddle).to_string();
    let answer_text = req.answer.as_deref().unwrap_or(&existing.answer).to_string();
    let hint_text = req.hint.as_deref().or(existing.hint.as_deref()).map(|s| s.to_string());
    let category_text = req.category.as_deref().unwrap_or(&existing.category).to_string();
    let difficulty_val = req.difficulty.unwrap_or(existing.difficulty);

    let updated: Riddle = sqlx::query_as(
        r#"UPDATE riddles
           SET riddle = $1, answer = $2, hint = $3, category = $4, difficulty = $5
           WHERE id = $6
           RETURNING *"#,
    )
    .bind(riddle_text)
    .bind(answer_text)
    .bind(hint_text)
    .bind(category_text)
    .bind(difficulty_val)
    .bind(id)
    .fetch_one(&pool)
    .await?;

    Ok(Json(json!({ "success": true, "data": updated })))
}

/// DELETE /api/riddles/:id - 删除灯谜
pub async fn delete_riddle(
    State(pool): State<PgPool>,
    Path(id): Path<Uuid>,
) -> AppResult<Json<Value>> {
    let result = sqlx::query("DELETE FROM riddles WHERE id = $1")
        .bind(id)
        .execute(&pool)
        .await?;

    if result.rows_affected() == 0 {
        return Err(AppError::NotFound(format!("灯谜 {} 不存在", id)));
    }

    Ok(Json(json!({ "success": true, "message": "删除成功" })))
}
