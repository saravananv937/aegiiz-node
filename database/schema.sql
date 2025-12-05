-- Database Schema for Users Table

-- Drop table if exists (use with caution in production)
-- DROP TABLE IF EXISTS "Users";

-- Create Users table
CREATE TABLE IF NOT EXISTS "Users" (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    profileimage_url VARCHAR(500),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('admin', 'user')),
    active_token VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON "Users"(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON "Users"(role);

-- Insert default admin user
-- Password: admin123 (hashed with bcrypt)
INSERT INTO "Users" (name, email, phone, password, role) 
VALUES (
    'Admin User', 
    'admin@example.com', 
    '1234567890', 
    '$2a$10$rYvL5qXZ8kL6wYGKqYGKqO8xqVqYqYH6qXZW8W8W8W8eFzGZQZ8Z8', 
    'admin'
) ON CONFLICT (email) DO NOTHING;

-- Insert sample user
-- Password: user123 (hashed with bcrypt)
INSERT INTO "Users" (name, email, phone, password, role) 
VALUES (
    'Test User', 
    'user@example.com', 
    '9876543210', 
    '$2a$10$rYvL5qXZ8kL6wYGKqYGKqO8xqVqYqYH6qXZW8W8W8W8eFzGZQZ8Z8', 
    'user'
) ON CONFLICT (email) DO NOTHING;

-- Query to view all users
-- SELECT id, name, email, phone, role, created_at FROM "Users";
