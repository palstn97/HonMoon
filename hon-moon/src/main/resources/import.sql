SET FOREIGN_KEY_CHECKS=0;

INSERT INTO couple (id, representative_email) VALUES (1, 'test@example.com');
INSERT INTO category (id, name, type) VALUES (1, '웨딩홀', 'WEDDING');
INSERT INTO category (id, name, type) VALUES (2, '스튜디오', 'STUDIO');
INSERT INTO category (id, name, type) VALUES (3, '드레스', 'DRESS');
INSERT INTO category (id, name, type) VALUES (4, '메이크업', 'MAKEUP');

SET FOREIGN_KEY_CHECKS=1;
