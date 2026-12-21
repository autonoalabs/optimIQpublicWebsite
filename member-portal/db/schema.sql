-- OptimIQ Consultus MySQL Database Schema
-- Target: MySQL 8.0+ (utf8mb4 / utf8mb4_unicode_ci)

CREATE DATABASE IF NOT EXISTS `optimiq_consultus`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `optimiq_consultus`;

-- ============================================================================
-- 1. PUBLIC WEBSITE INTAKE TABLES
-- ============================================================================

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

-- ============================================================================
-- 2. MEMBERS PORTAL SCHEMA (User Creation & Authentication)
-- ============================================================================

CREATE TABLE IF NOT EXISTS `roles` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `code` VARCHAR(50) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_roles_code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `ctq_scoring_roles` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `code` VARCHAR(80) NOT NULL,
  `name` VARCHAR(120) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_ctq_scoring_roles_code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `organizations` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `org_type` ENUM('consulting_firm', 'client') NOT NULL,
  `country` VARCHAR(100) NULL,
  `status` ENUM('active', 'suspended') NOT NULL DEFAULT 'active',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_org_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `public_id` CHAR(36) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(40) NULL,
  `country_of_origin` VARCHAR(100) NULL,
  `country_of_residence` VARCHAR(100) NULL,
  `user_type` ENUM('consultant', 'staff', 'firm', 'client') NOT NULL,
  `organization_id` BIGINT UNSIGNED NULL,
  `source_system` VARCHAR(50) NOT NULL DEFAULT 'cta',
  `source_ref` VARCHAR(100) NULL,
  `status` ENUM('active', 'disabled') NOT NULL DEFAULT 'active',
  `must_change_password` TINYINT(1) NOT NULL DEFAULT 0,
  `failed_login_count` INT UNSIGNED NOT NULL DEFAULT 0,
  `locked_until` DATETIME NULL,
  `last_login_at` DATETIME NULL,
  `created_by` BIGINT UNSIGNED NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_public_id` (`public_id`),
  UNIQUE KEY `uq_users_email` (`email`),
  INDEX `idx_users_org` (`organization_id`),
  CONSTRAINT `fk_users_organization` FOREIGN KEY (`organization_id`) REFERENCES `organizations` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `user_roles` (
  `user_id` BIGINT UNSIGNED NOT NULL,
  `role_id` BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`user_id`, `role_id`),
  CONSTRAINT `fk_user_roles_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_user_roles_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `cta_candidates` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NOT NULL,
  `email` VARCHAR(255) NULL,
  `contact_type` VARCHAR(20) NULL DEFAULT 'Email',
  `contact_value` VARCHAR(255) NULL,
  `fullName` VARCHAR(255) NULL,
  `role_type` VARCHAR(80) NULL,
  `experience_years` VARCHAR(40) NULL,
  `main_domain` VARCHAR(120) NULL,
  `profile_url` VARCHAR(512) NULL,
  `starting_tier` VARCHAR(80) NULL,
  `estimated_upside` VARCHAR(60) NULL,
  `language` ENUM('en', 'ar') NOT NULL DEFAULT 'en',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_cta_candidates_user` (`user_id`),
  CONSTRAINT `fk_cta_candidates_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `cta_consulting_firms` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NOT NULL,
  `organization_id` BIGINT UNSIGNED NULL,
  `email` VARCHAR(255) NULL,
  `contact_type` VARCHAR(20) NULL DEFAULT 'Email',
  `contact_value` VARCHAR(255) NULL,
  `firmLegalName` VARCHAR(255) NULL,
  `contactName` VARCHAR(255) NULL,
  `need_type` VARCHAR(80) NULL,
  `primary_domain` VARCHAR(120) NULL,
  `firm_size` VARCHAR(64) NULL,
  `estimated_winback` VARCHAR(60) NULL,
  `language` ENUM('en', 'ar') NOT NULL DEFAULT 'en',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_cta_firms_user` (`user_id`),
  INDEX `idx_cta_firms_org` (`organization_id`),
  CONSTRAINT `fk_cta_firms_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_cta_firms_org` FOREIGN KEY (`organization_id`) REFERENCES `organizations` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `cta_client_leads` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NOT NULL,
  `organization_id` BIGINT UNSIGNED NULL,
  `email` VARCHAR(255) NULL,
  `contact_type` VARCHAR(20) NULL DEFAULT 'Email',
  `contact_value` VARCHAR(255) NULL,
  `organizationName` VARCHAR(255) NULL,
  `contactName` VARCHAR(255) NULL,
  `need_type` VARCHAR(80) NULL,
  `domain_area` VARCHAR(120) NULL,
  `summary` TEXT NULL,
  `planned_budget` VARCHAR(40) NULL,
  `estimated_value_kept` VARCHAR(60) NULL,
  `language` ENUM('en', 'ar') NOT NULL DEFAULT 'en',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_cta_clients_user` (`user_id`),
  INDEX `idx_cta_clients_org` (`organization_id`),
  CONSTRAINT `fk_cta_clients_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_cta_clients_org` FOREIGN KEY (`organization_id`) REFERENCES `organizations` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `user_selected_roles` (
  `user_id` BIGINT UNSIGNED NOT NULL,
  `scoring_role_id` BIGINT UNSIGNED NOT NULL,
  `origin` ENUM('cta', 'role_fit') NOT NULL DEFAULT 'cta',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`, `scoring_role_id`),
  CONSTRAINT `fk_user_selected_roles_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_user_selected_roles_scoring` FOREIGN KEY (`scoring_role_id`) REFERENCES `ctq_scoring_roles` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `cta_account_profiles` (
  `user_id` BIGINT UNSIGNED NOT NULL,
  `contact_type` ENUM('Mobile', 'Email') NOT NULL DEFAULT 'Email',
  `contact_verified` TINYINT(1) NOT NULL DEFAULT 1,
  `registration_status` ENUM('registering', 'submitted') NOT NULL DEFAULT 'submitted',
  `cta_roles` JSON NULL,
  `wizard_draft` JSON NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  CONSTRAINT `fk_cta_account_profiles_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed lookup tables
INSERT IGNORE INTO `roles` (`code`, `name`) VALUES
  ('consultant', 'Consultant'),
  ('staff', 'Staff'),
  ('firm', 'Consulting Firm'),
  ('client', 'Client');

INSERT IGNORE INTO `ctq_scoring_roles` (`code`, `name`) VALUES
  ('Consultant', 'Consultant'),
  ('Strategic Advisor', 'Strategic Advisor'),
  ('Project Manager', 'Project Manager');
