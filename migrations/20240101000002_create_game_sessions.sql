CREATE TABLE game_sessions (
    id          UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
    riddle_id   UUID        NOT NULL REFERENCES riddles(id) ON DELETE CASCADE,
    player_name TEXT        NOT NULL DEFAULT '匿名玩家',
    attempt     TEXT        NOT NULL,
    is_correct  BOOLEAN     NOT NULL DEFAULT FALSE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_game_sessions_riddle_id ON game_sessions(riddle_id);
CREATE INDEX idx_game_sessions_player_name ON game_sessions(player_name);
