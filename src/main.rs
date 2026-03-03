use axum::{routing::get, Json, Router};
use serde_json::json;
use tower_http::cors::{Any, CorsLayer};
use tower_http::trace::TraceLayer;
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};

mod config;
mod db;
mod error;
mod handlers;
mod models;
mod routes;

#[tokio::main]
async fn main() {
    // 初始化日志
    tracing_subscriber::registry()
        .with(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "riddles=info,tower_http=info".into()),
        )
        .with(tracing_subscriber::fmt::layer())
        .init();

    // 加载配置
    let cfg = config::Config::from_env().expect("配置加载失败");
    tracing::info!("服务启动配置: {:?}", cfg);

    // 建立数据库连接池
    let pool = db::create_pool(&cfg.database_url)
        .await
        .expect("数据库连接失败");

    // 运行数据库迁移
    sqlx::migrate!("./migrations")
        .run(&pool)
        .await
        .expect("数据库迁移失败");
    tracing::info!("数据库迁移完成");

    // 跨域配置（开发环境允许所有来源）
    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    // 组装路由
    let app = Router::new()
        .route("/health", get(health_check))
        .merge(routes::api_router(pool))
        .layer(TraceLayer::new_for_http())
        .layer(cors);

    let addr: std::net::SocketAddr = cfg
        .server_addr()
        .parse()
        .expect("服务地址解析失败");

    tracing::info!("🚀 灯谜服务已启动，监听地址: http://{}", addr);

    let listener = tokio::net::TcpListener::bind(&addr).await.unwrap();
    axum::serve(listener, app).await.unwrap();
}

async fn health_check() -> Json<serde_json::Value> {
    Json(json!({
        "status": "ok",
        "service": "猜灯谜后端服务",
        "version": env!("CARGO_PKG_VERSION"),
    }))
}
