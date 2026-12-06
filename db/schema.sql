-- OptimIQ Consultus MySQL Database Schema
-- Target: MySQL 8.0+

CREATE DATABASE IF NOT EXISTS `optimiq_consultus`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `optimiq_consultus`;

CREATE TABLE IF NOT EXISTS `client_inquiries` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(160) NOT NULL,
  `work_email` VARCHAR(190) NOT NULL,
  `phone` VARCHAR(64) NOT NULL,
  `organization` VARCHAR(190) NOT NULL,
  `need_type` VARCHAR(80) NOT NULL,
  `domain_area` VARCHAR(120) NOT NULL,
  `summary` TEXT NULL,
  `planned_budget` VARCHAR(40) NULL,
  `estimated_value_kept` VARCHAR(60) NULL,
  `language` ENUM('en', 'ar') NOT NULL DEFAULT 'en',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_client_email` (`work_email`),
  INDEX `idx_client_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `consultant_applications` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `role_type` VARCHAR(80) NOT NULL,
  `full_name` VARCHAR(160) NOT NULL,
  `work_email` VARCHAR(190) NOT NULL,
  `phone` VARCHAR(64) NOT NULL,
  `experience_years` VARCHAR(40) NOT NULL,
  `main_domain` VARCHAR(120) NOT NULL,
  `profile_url` VARCHAR(512) NOT NULL,
  `starting_tier` VARCHAR(80) NULL,
  `estimated_upside` VARCHAR(60) NULL,
  `language` ENUM('en', 'ar') NOT NULL DEFAULT 'en',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_consultant_email` (`work_email`),
  INDEX `idx_consultant_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `firm_partnerships` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `firm_name` VARCHAR(190) NOT NULL,
  `contact_name_title` VARCHAR(160) NOT NULL,
  `work_email` VARCHAR(190) NOT NULL,
  `phone` VARCHAR(64) NOT NULL,
  `need_type` VARCHAR(80) NOT NULL,
  `primary_domain` VARCHAR(120) NOT NULL,
  `firm_size` VARCHAR(64) NOT NULL,
  `estimated_winback` VARCHAR(60) NULL,
  `language` ENUM('en', 'ar') NOT NULL DEFAULT 'en',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_firm_email` (`work_email`),
  INDEX `idx_firm_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(160) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `phone` VARCHAR(64) NULL,
  `sender_role` VARCHAR(60) NOT NULL,
  `message` TEXT NOT NULL,
  `language` ENUM('en', 'ar') NOT NULL DEFAULT 'en',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_contact_email` (`email`),
  INDEX `idx_contact_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
