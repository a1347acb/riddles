CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TYPE difficulty_level AS ENUM ('1', '2', '3', '4', '5');

CREATE TABLE riddles (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    riddle      TEXT        NOT NULL,
    answer      TEXT        NOT NULL,
    hint        TEXT,
    category    VARCHAR(50) NOT NULL DEFAULT '其他',
    difficulty  SMALLINT    NOT NULL DEFAULT 1 CHECK (difficulty BETWEEN 1 AND 5),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 自动更新 updated_at 字段
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_riddles_updated_at
    BEFORE UPDATE ON riddles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 插入示例数据
INSERT INTO riddles (riddle, answer, hint, category, difficulty) VALUES
  ('麻屋子，红帐子，里面住个白胖子', '花生', '一种常见的坚果', '植物', 1),
  ('一物生得真奇怪，肚皮上面长嘴巴，喝完东西眼睛怪，越喝越想闭起来', '茶壶', '泡茶用的器具', '物品', 2),
  ('有嘴不说话，有眼不看路，有腿不走路，有翅不飞翔', '椅子', '常见家具', '物品', 1),
  ('两兄弟，各自分，合起来，才好用', '筷子', '中国传统餐具', '物品', 2),
  ('千条线，万条线，落在水里看不见', '雨', '自然现象', '自然', 2),
  ('上边毛，下边毛，中间一颗黑葡萄', '眼睛', '人体器官', '身体', 1),
  ('有头没有颈，有尾没有腿，没手能写字，没脚能走路', '笔', '文具', '物品', 2),
  ('小时四条腿，长大两条腿，老了三条腿', '人', '经典谜语', '人物', 3),
  ('不是蜜蜂，嗡嗡直叫；不是飞鸟，在天飞翔', '飞机', '交通工具', '交通', 2),
  ('七十二变，腾云驾雾，手持金箍棒，保唐僧西行', '孙悟空', '《西游记》人物', '人物', 1);
