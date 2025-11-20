SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS user_checklist;
DROP TABLE IF EXISTS category;
DROP TABLE IF EXISTS couple;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO couple (id, representative_email) VALUES (1, 'test@example.com');

INSERT INTO category (id, name, type) VALUES
(1, '웨딩홀', 'WEDDING'),
(2, '스튜디오', 'STUDIO'),
(3, '드레스', 'DRESS'),
(4, '메이크업', 'MAKEUP');
