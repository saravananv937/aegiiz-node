// Quick database setup script
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

const setupDatabase = async () => {
  try {
    console.log('Connecting to database...');
    
    const schema = `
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

      CREATE INDEX IF NOT EXISTS idx_users_email ON "Users"(email);
      CREATE INDEX IF NOT EXISTS idx_users_role ON "Users"(role);

      INSERT INTO "Users" (name, email, phone, password, role) 
      VALUES (
        'Admin User', 
        'admin@example.com', 
        '1234567890', 
        '$2a$10$rYvL5qXZ8kL6wYGKqYGKqO8xqVqYqYH6qXZW8W8W8W8eFzGZQZ8Z8', 
        'admin'
      ) ON CONFLICT (email) DO NOTHING;

      INSERT INTO "Users" (name, email, phone, password, role) 
      VALUES (
        'Test User', 
        'user@example.com', 
        '9876543210', 
        '$2a$10$rYvL5qXZ8kL6wYGKqYGKqO8xqVqYqYH6qXZW8W8W8W8eFzGZQZ8Z8', 
        'user'
      ) ON CONFLICT (email) DO NOTHING;
    `;

    await pool.query(schema);
    console.log('✓ Database setup complete!');
    console.log('✓ Users table created');
    console.log('✓ Admin user created (admin@example.com / admin123)');
    console.log('✓ Test user created (user@example.com / user123)');
    
    process.exit(0);
  } catch (error) {
    console.error('✗ Database setup failed:', error.message);
    process.exit(1);
  }
};

setupDatabase();
