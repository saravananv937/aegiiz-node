# Login API - REST API with JWT Authentication

## Features
- Admin and User Login with JWT Authentication
- Admin: Full CRUD operations on all users
- User: CRUD operations on own data only
- Single device login enforcement
- Token invalidation on new device login
- PostgreSQL database
- Profile image support

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Update `.env` file with your database credentials

3. Create database table:
```sql
CREATE TABLE "Users" (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    profileimage_url VARCHAR(500),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user',
    active_token VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin
INSERT INTO "Users" (name, email, phone, password, role) 
VALUES ('Admin', 'admin@example.com', '1234567890', '$2a$10$8xqVqYqYH6qXZW8W8W8W8eFzGZQZ8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8', 'admin');
-- Password: admin123
```

4. Run the server:
```bash
npm start
```

## API Documentation
See `POSTMAN_COLLECTION.md` for all API endpoints and cURL commands.
