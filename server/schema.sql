-- Skill Path database (run once in phpMyAdmin > SQL tab, or let the server create it)
CREATE DATABASE IF NOT EXISTS skillpath CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE skillpath;

CREATE TABLE IF NOT EXISTS users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  full_name     VARCHAR(100) NOT NULL,
  student_id    VARCHAR(20)  NOT NULL UNIQUE,
  email         VARCHAR(150) NOT NULL UNIQUE,
  phone         VARCHAR(25)  NOT NULL DEFAULT '',
  university    VARCHAR(150) NOT NULL,
  degree        VARCHAR(100) NOT NULL,
  academic_year VARCHAR(20)  NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Everything a student saves (profile, answers, assignments, roadmap progress...)
-- one row per student per key
CREATE TABLE IF NOT EXISTS user_data (
  user_id    INT NOT NULL,
  data_key   VARCHAR(100) NOT NULL,
  data_value LONGTEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, data_key),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
