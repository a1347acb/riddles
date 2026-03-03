use axum::{
    extract::{Path, State},
    Json,
};
use serde_json::{json, Value};
use sqlx::PgPool;
use uuid::Uuid;

use crate::{
    error::{AppError, AppResult},
    models::{
        game_session::{GameSession, GuessRequest, GuessResult},
        riddle::Riddle,
    },
};

/// POST /api/riddles/:id/guess - 提交猜谜答案
pub async fn guess_riddle(
    State(pool): State<PgPool>,
    Path(id): Path<Uuid>,
    Json(req): Json<GuessRequest>,
) -> AppResult<Json<Value>> {
    if req.attempt.trim().is_empty() {
        return Err(AppError::BadRequest("答案不能为空".to_string()));
    }

    // 查询灯谜（含答案，用于比对）
    let riddle: Option<Riddle> = sqlx::query_as("SELECT * FROM riddles WHERE id = $1")
        .bind(id)
        .fetch_optional(&pool)
        .await?;

    let riddle = riddle.ok_or_else(|| AppError::NotFound(format!("灯谜 {} 不存在", id)))?;

    let attempt = req.attempt.trim().to_string();
    let player_name = req
        .player_name
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or("匿名玩家")
        .to_string();

    // 忽略大小写和首尾空白进行比对
    let is_correct = attempt.to_lowercase() == riddle.answer.trim().to_lowercase();

    // 记录游戏会话
    let session: GameSession = sqlx::query_as(
        r#"INSERT INTO game_sessions (riddle_id, player_name, attempt, is_correct)
           VALUES ($1, $2, $3, $4)
           RETURNING *"#,
    )
    .bind(id)
    .bind(&player_name)
    .bind(&attempt)
    .bind(is_correct)
    .fetch_one(&pool)
    .await?;

    let result = GuessResult {
        is_correct,
        message: if is_correct {
            format!("🎉 恭喜答对了！答案是「{}」", riddle.answer)
        } else {
            "❌ 答案不对，再想想吧～".to_string()
        },
        answer: if is_correct {
            Some(riddle.answer.clone())
        } else {
            None
        },
        session_id: session.id,
    };

    Ok(Json(json!({ "success": true, "data": result })))
}

/// GET /api/riddles/:id/hint - 获取灯谜提示
pub async fn get_hint(
    State(pool): State<PgPool>,
    Path(id): Path<Uuid>,
) -> AppResult<Json<Value>> {
    let row: Option<(Option<String>,)> =
        sqlx::query_as("SELECT hint FROM riddles WHERE id = $1")
            .bind(id)
            .fetch_optional(&pool)
            .await?;

    match row {
        None => Err(AppError::NotFound(format!("灯谜 {} 不存在", id))),
        Some((hint,)) => match hint {
            Some(h) => Ok(Json(json!({ "success": true, "data": { "hint": h } }))),
            None => Ok(Json(
                json!({ "success": true, "data": { "hint": null }, "message": "该灯谜暂无提示" }),
            )),
        },
    }
}

/// GET /api/stats - 猜谜统计数据
pub async fn get_stats(State(pool): State<PgPool>) -> AppResult<Json<Value>> {
    let total_riddles: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM riddles")
        .fetch_one(&pool)
        .await?;

    let total_guesses: i64 = sqlx::query_scalar("SELECT COUNT(*) FROM game_sessions")
        .fetch_one(&pool)
        .await?;

    let correct_guesses: i64 =
        sqlx::query_scalar("SELECT COUNT(*) FROM game_sessions WHERE is_correct = true")
            .fetch_one(&pool)
            .await?;

    let accuracy_rate = if total_guesses > 0 {
        (correct_guesses as f64 / total_guesses as f64 * 100.0 * 100.0).round() / 100.0
    } else {
        0.0
    };

    Ok(Json(json!({
        "success": true,
        "data": {
            "total_riddles": total_riddles,
            "total_guesses": total_guesses,
            "correct_guesses": correct_guesses,
            "accuracy_rate": accuracy_rate,
        }
    })))
}
