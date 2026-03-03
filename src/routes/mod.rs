use axum::{
    routing::{get, post},
    Router,
};
use sqlx::PgPool;

use crate::handlers::{
    game::{get_hint, get_stats, guess_riddle},
    riddles::{create_riddle, delete_riddle, get_random_riddle, get_riddle, list_riddles, update_riddle},
};

pub fn api_router(pool: PgPool) -> Router {
    Router::new()
        // 灯谜管理路由
        .route("/api/riddles", get(list_riddles).post(create_riddle))
        .route("/api/riddles/random", get(get_random_riddle))
        .route(
            "/api/riddles/{id}",
            get(get_riddle).put(update_riddle).delete(delete_riddle),
        )
        // 猜谜游戏路由
        .route("/api/riddles/{id}/guess", post(guess_riddle))
        .route("/api/riddles/{id}/hint", get(get_hint))
        // 统计数据
        .route("/api/stats", get(get_stats))
        .with_state(pool)
}
