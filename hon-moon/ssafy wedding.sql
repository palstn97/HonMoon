CREATE TABLE `cart` (
	`id`	BIGINT	NOT NULL,
	`couple_id`	BIGINT	NOT NULL,
	`shop_id`	BIGINT	NOT NULL,
	`memo`	TEXT	NULL
);

CREATE TABLE `self_cart` (
	`id`	BIGINT	NOT NULL,
	`couple_id`	BIGINT	NOT NULL,
	`shop_name`	VARCHAR(255)	NOT NULL,
	`price`	INT	NULL,
	`memo`	TEXT	NULL,
	`type`	ENUM('WEDDING', 'STUDIO', 'DRESS', 'MAKEUP')	NULL
);

CREATE TABLE `CopyOfCard` (
	`id`	BIGINT	NOT NULL,
	`card_id`	BIGINT	NOT NULL,
	`transactionUniqueNo`	BIGINT	NULL,
	`categoryName`	VARCHAR(100)	NULL,
	`transactionBalance`	INT	NOT NULL
);

CREATE TABLE `user` (
	`id`	BIGINT	NOT NULL,
	`couple_id`	BIGINT	NOT NULL,
	`email`	VARCHAR(255)	NOT NULL,
	`password`	VARCHAR(255)	NOT NULL,
	`name`	VARCHAR(255)	NULL
);

CREATE TABLE `couple` (
	`id`	BIGINT	NOT NULL,
	`representative_email`	VARCHAR(255)	NOT NULL,
	`user_key`	VARCHAR(50)	NULL
);

CREATE TABLE `confirmation` (
	`id`	BIGINT	NOT NULL,
	`couple_id`	BIGINT	NOT NULL,
	`check_id`	BIGINT	NOT NULL,
	`isSelf`	Boolean	NULL,
	`cart_id`	BIGINT	NULL
);

CREATE TABLE `budget` (
	`id`	BIGINT	NOT NULL,
	`couple_id`	BIGINT	NOT NULL,
	`checklist_id`	BIGINT	NOT NULL,
	`total`	VARCHAR(255)	NULL
);

CREATE TABLE `category` (
	`id`	BIGINT	NOT NULL,
	`name`	VARCHAR(100)	NOT NULL,
	`type`	ENUM('WEDDING', 'STUDIO', 'DRESS', 'MAKEUP')	NULL
);

CREATE TABLE `Card` (
	`id`	BIGINT	NOT NULL,
	`couple_id`	BIGINT	NOT NULL,
	`cardNo`	VARCHAR(100)	NOT NULL,
	`cvc`	INT	NOT NULL,
	`cardIssuerName`	VARCHAR(100)	NULL,
	`cardName`	VARCHAR(100)	NULL,
	`lastUpdateAt`	VARCHAR(100)	NULL
);

CREATE TABLE `shop` (
	`id`	BIGINT	NOT NULL,
	`type`	ENUM('WEDDING', 'STUDIO', 'DRESS', 'MAKEUP')	NULL,
	`name`	VARCHAR(100)	NOT NULL,
	`price`	INT	NULL,
	`information`	VARCHAR(255)	NULL
);

CREATE TABLE `user_checklist` (
	`id`	BIGINT	NOT NULL,
	`couple_id`	BIGINT	NOT NULL,
	`category_id`	BIGINT	NOT NULL,
	`is_completed`	BOOLEAN	NULL,
	`importance`	ENUM('REQUIRED', 'IMPORTANT', 'OPTIONAL')	NULL
);

ALTER TABLE `cart` ADD CONSTRAINT `PK_CART` PRIMARY KEY (
	`id`
);

ALTER TABLE `self_cart` ADD CONSTRAINT `PK_SELF_CART` PRIMARY KEY (
	`id`
);

ALTER TABLE `CopyOfCard` ADD CONSTRAINT `PK_COPYOFCARD` PRIMARY KEY (
	`id`
);

ALTER TABLE `user` ADD CONSTRAINT `PK_USER` PRIMARY KEY (
	`id`
);

ALTER TABLE `couple` ADD CONSTRAINT `PK_COUPLE` PRIMARY KEY (
	`id`
);

ALTER TABLE `confirmation` ADD CONSTRAINT `PK_CONFIRMATION` PRIMARY KEY (
	`id`
);

ALTER TABLE `budget` ADD CONSTRAINT `PK_BUDGET` PRIMARY KEY (
	`id`
);

ALTER TABLE `category` ADD CONSTRAINT `PK_CATEGORY` PRIMARY KEY (
	`id`
);

ALTER TABLE `Card` ADD CONSTRAINT `PK_CARD` PRIMARY KEY (
	`id`
);

ALTER TABLE `shop` ADD CONSTRAINT `PK_SHOP` PRIMARY KEY (
	`id`
);

ALTER TABLE `user_checklist` ADD CONSTRAINT `PK_USER_CHECKLIST` PRIMARY KEY (
	`id`
);

