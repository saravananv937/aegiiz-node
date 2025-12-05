# 📊 Project Architecture & Structure

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT                              │
│              (Postman / Frontend App / cURL)                │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTP Requests (REST API)
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                     EXPRESS SERVER                          │
│                    (server.js - Port 3000)                  │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        │                             │
┌───────▼────────┐           ┌───────▼────────┐
│  Admin Routes  │           │  User Routes   │
│ /api/admin/*   │           │  /api/user/*   │
└───────┬────────┘           └───────┬────────┘
        │                             │
        │                             │
┌───────▼────────┐           ┌───────▼────────┐
│ adminController│           │ userController │
└───────┬────────┘           └───────┬────────┘
        │                             │
        └──────────────┬──────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
┌───────▼────┐  ┌──────▼─────┐  ┌────▼──────┐
│ Middleware │  │  Utils     │  │  Models   │
│  - auth    │  │  - jwt     │  │  - User   │
│  - validator│ │  - bcrypt  │  │           │
└────────────┘  └────────────┘  └─────┬─────┘
                                       │
                                       │
                         ┌─────────────▼──────────────┐
                         │    PostgreSQL Database     │
                         │      Table: "Users"        │
                         └────────────────────────────┘
```

## 📁 Detailed File Structure

```
Login_API/
│
├── 📝 Configuration Files
│   ├── .env                      # Environment variables (DB, JWT, etc.)
│   ├── .gitignore                # Git ignore patterns
│   ├── package.json              # Dependencies and scripts
│   ├── README.md                 # Project overview
│   ├── SETUP_GUIDE.md            # Setup instructions
│   ├── POSTMAN_COLLECTION.md     # API docs & cURL commands
│   └── PROJECT_STRUCTURE.md      # This file
│
├── 🗄️ config/
│   └── database.js               # PostgreSQL connection pool
│
├── 🎮 controllers/
│   ├── adminController.js        # Admin CRUD operations
│   │   ├── adminLogin()          # Admin authentication
│   │   ├── getAllUsers()         # Fetch all users
│   │   ├── getUserById()         # Fetch user by ID
│   │   ├── createUser()          # Create new user
│   │   ├── updateUserByAdmin()   # Update any user
│   │   ├── deleteUser()          # Delete any user
│   │   └── adminLogout()         # Logout admin
│   │
│   └── userController.js         # User self-management
│       ├── userLogin()           # User authentication
│       ├── userRegister()        # New user registration
│       ├── getOwnProfile()       # Get own profile
│       ├── updateOwnProfile()    # Update own profile
│       ├── deleteOwnAccount()    # Delete own account
│       └── userLogout()          # Logout user
│
├── 💾 database/
│   └── schema.sql                # Database schema
│       ├── CREATE TABLE Users    # Table definition
│       ├── CREATE INDEXES        # Performance indexes
│       └── INSERT sample data    # Default admin & user
│
├── 🛡️ middleware/
│   ├── auth.js                   # Authentication & Authorization
│   │   ├── authenticateToken()   # Verify JWT token
│   │   ├── isAdmin()             # Check admin role
│   │   └── isOwnerOrAdmin()      # Check ownership
│   │
│   └── validator.js              # Request validation
│       ├── validate()            # Validation error handler
│       ├── loginValidation       # Login rules
│       ├── registerValidation    # Registration rules
│       ├── updateValidation      # Update rules
│       └── idValidation          # ID parameter rules
│
├── 📊 models/
│   └── User.js                   # User database model
│       ├── findByEmail()         # Find user by email
│       ├── findById()            # Find user by ID
│       ├── findAll()             # Get all users
│       ├── create()              # Create new user
│       ├── update()              # Update user
│       ├── delete()              # Delete user
│       ├── updateToken()         # Save active token
│       ├── clearToken()          # Remove active token
│       └── verifyActiveToken()   # Check token validity
│
├── 🛣️ routes/
│   ├── adminRoutes.js            # Admin API endpoints
│   │   ├── POST   /login         # Admin login
│   │   ├── POST   /logout        # Admin logout
│   │   ├── GET    /users         # Get all users
│   │   ├── GET    /users/:id     # Get user by ID
│   │   ├── POST   /users         # Create user
│   │   ├── PUT    /users/:id     # Update user
│   │   └── DELETE /users/:id     # Delete user
│   │
│   └── userRoutes.js             # User API endpoints
│       ├── POST   /register      # User registration
│       ├── POST   /login         # User login
│       ├── POST   /logout        # User logout
│       ├── GET    /profile       # Get own profile
│       ├── PUT    /profile       # Update own profile
│       └── DELETE /profile       # Delete own account
│
├── 🔧 scripts/
│   └── generatePasswords.js      # Generate bcrypt hashes
│
├── 🛠️ utils/
│   ├── bcrypt.js                 # Password hashing
│   │   ├── hashPassword()        # Hash plain password
│   │   └── comparePassword()     # Verify password
│   │
│   └── jwt.js                    # JWT token management
│       ├── generateToken()       # Create JWT token
│       └── verifyToken()         # Decode JWT token
│
└── 🚀 server.js                  # Application entry point
    ├── Express app setup
    ├── Middleware configuration
    ├── Route mounting
    ├── Error handling
    └── Server startup
```

## 🔄 Request Flow

### Admin Login Flow
```
1. Client → POST /api/admin/login
2. Router → adminRoutes.js
3. Validator → Check email & password format
4. Controller → adminController.adminLogin()
5. Model → User.findByEmail()
6. Database → Query Users table
7. Utils → comparePassword() & generateToken()
8. Model → User.updateToken() (invalidate old token)
9. Response → { user, token }
```

### Protected Route Flow
```
1. Client → GET /api/admin/users (with Bearer token)
2. Router → adminRoutes.js
3. Middleware → authenticateToken()
   ├── Extract token from header
   ├── Verify JWT signature
   └── Check token is active in DB
4. Middleware → isAdmin()
5. Controller → adminController.getAllUsers()
6. Model → User.findAll()
7. Database → Query all users
8. Response → { users[] }
```

### User Update Own Profile Flow
```
1. Client → PUT /api/user/profile (with Bearer token)
2. Router → userRoutes.js
3. Middleware → authenticateToken()
4. Validator → Validate input fields
5. Controller → userController.updateOwnProfile()
6. Model → User.findById() & User.update()
7. Database → UPDATE Users WHERE id = userId
8. Response → { updatedUser }
```

## 🗃️ Database Schema

```sql
Table: "Users"
┌─────────────────┬──────────────┬─────────────┬──────────┐
│ Column          │ Type         │ Constraints │ Default  │
├─────────────────┼──────────────┼─────────────┼──────────┤
│ id              │ SERIAL       │ PRIMARY KEY │ AUTO     │
│ name            │ VARCHAR(255) │ NOT NULL    │ -        │
│ profileimage_url│ VARCHAR(500) │ -           │ NULL     │
│ email           │ VARCHAR(255) │ UNIQUE      │ -        │
│ phone           │ VARCHAR(20)  │ -           │ NULL     │
│ password        │ VARCHAR(255) │ NOT NULL    │ -        │
│ role            │ VARCHAR(20)  │ CHECK       │ 'user'   │
│ active_token    │ VARCHAR(500) │ -           │ NULL     │
│ created_at      │ TIMESTAMP    │ -           │ NOW()    │
│ updated_at      │ TIMESTAMP    │ -           │ NOW()    │
└─────────────────┴──────────────┴─────────────┴──────────┘

Indexes:
- idx_users_email (email)
- idx_users_role (role)
```

## 🔐 Security Features

### 1. JWT Authentication
- **Token Generation**: On login, unique token created with user info
- **Token Storage**: Stored in `active_token` column
- **Token Verification**: Every request verifies token signature and DB validity
- **Token Expiration**: 24 hours (configurable in .env)

### 2. Single Device Login
```
Login Flow:
1. User logs in from Device A → Token_A generated
2. Token_A stored in active_token column (overwrites previous)
3. User logs in from Device B → Token_B generated
4. Token_B stored in active_token column (Token_A invalidated)
5. Device A tries API call with Token_A → 403 Forbidden
6. Device B API call with Token_B → ✓ Success
```

### 3. Password Security
- **Hashing**: Bcrypt with salt rounds (10)
- **No plain text**: Passwords never stored in plain text
- **Comparison**: Bcrypt compare function for verification

### 4. Role-Based Access Control (RBAC)
```
Admin Permissions:
✓ Full CRUD on all users
✓ View all user data
✓ Create/Update/Delete any user

User Permissions:
✓ CRUD on own profile only
✓ View own data
✓ Update/Delete own account
✗ Cannot access other users
```

### 5. Input Validation
- Email format validation
- Password strength requirements (min 6 chars)
- Phone number validation
- SQL injection prevention (parameterized queries)
- XSS prevention (input sanitization)

## 🔗 API Endpoint Matrix

| Endpoint                    | Method | Auth     | Role  | Description              |
|-----------------------------|--------|----------|-------|--------------------------|
| `/api/admin/login`          | POST   | No       | -     | Admin login              |
| `/api/admin/logout`         | POST   | Yes      | Admin | Admin logout             |
| `/api/admin/users`          | GET    | Yes      | Admin | Get all users            |
| `/api/admin/users/:id`      | GET    | Yes      | Admin | Get user by ID           |
| `/api/admin/users`          | POST   | Yes      | Admin | Create user              |
| `/api/admin/users/:id`      | PUT    | Yes      | Admin | Update user              |
| `/api/admin/users/:id`      | DELETE | Yes      | Admin | Delete user              |
| `/api/user/register`        | POST   | No       | -     | User registration        |
| `/api/user/login`           | POST   | No       | -     | User login               |
| `/api/user/logout`          | POST   | Yes      | User  | User logout              |
| `/api/user/profile`         | GET    | Yes      | User  | Get own profile          |
| `/api/user/profile`         | PUT    | Yes      | User  | Update own profile       |
| `/api/user/profile`         | DELETE | Yes      | User  | Delete own account       |

## 📦 Dependencies

```json
{
  "express": "^4.18.2",           // Web framework
  "pg": "^8.11.3",                // PostgreSQL client
  "bcryptjs": "^2.4.3",           // Password hashing
  "jsonwebtoken": "^9.0.2",       // JWT tokens
  "dotenv": "^16.3.1",            // Environment variables
  "cors": "^2.8.5",               // CORS middleware
  "multer": "^1.4.5-lts.1",       // File upload (future)
  "express-validator": "^7.0.1",  // Input validation
  "nodemon": "^3.0.1"             // Dev auto-reload
}
```

## 🎯 Key Features Implemented

✅ RESTful API design
✅ JWT authentication
✅ Single device login (token invalidation)
✅ Role-based access control (Admin/User)
✅ Admin full CRUD operations
✅ User self-management CRUD
✅ Password hashing with bcrypt
✅ Input validation
✅ PostgreSQL database
✅ Error handling
✅ Request logging
✅ Environment configuration
✅ API documentation with cURL

## 🚀 Performance Optimizations

1. **Connection Pooling**: PostgreSQL connection pool for efficient DB queries
2. **Database Indexes**: Indexes on email and role columns
3. **Parameterized Queries**: Prepared statements for security and performance
4. **Token Caching**: Active token stored in DB for quick validation
5. **Minimal Data Transfer**: Only necessary fields returned in responses

## 🧪 Testing Strategy

1. **Unit Tests**: Test individual functions (controllers, utils)
2. **Integration Tests**: Test API endpoints with database
3. **Security Tests**: Test authentication, authorization, token invalidation
4. **Load Tests**: Test concurrent logins and token validation
5. **Edge Cases**: Test invalid inputs, expired tokens, deleted users

---

This architecture ensures:
- **Security**: JWT + bcrypt + role-based access
- **Scalability**: Connection pooling, indexes, stateless design
- **Maintainability**: Modular structure, clear separation of concerns
- **Performance**: Optimized queries, minimal data transfer
