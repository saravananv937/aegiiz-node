# 🎉 LOGIN API - Complete REST API with JWT Authentication

## ✅ Project Successfully Created!

Your complete REST API for Admin and User authentication with JWT tokens has been created with all the features you requested.

---

## 📋 Features Implemented

✅ **RESTful API Design**
✅ **JWT Token Authentication** 
✅ **Single Device Login** (Token invalidation on new device)
✅ **Admin Role** - Full CRUD operations on all users
✅ **User Role** - Self CRUD operations (own profile only)
✅ **PostgreSQL Database** - Users table
✅ **Password Hashing** - Bcrypt encryption
✅ **Input Validation** - Request validation
✅ **Session Management** - Max 1 device allowed
✅ **Token Regeneration** - New token on each login
✅ **Profile Image Support** - profileimage_url field
✅ **Complete API Documentation** - With cURL commands

---

## 🗂️ Project Structure

```
Login_API/
├── config/
│   └── database.js              # PostgreSQL connection
├── controllers/
│   ├── adminController.js       # Admin logic (CRUD all users)
│   └── userController.js        # User logic (CRUD own profile)
├── database/
│   └── schema.sql               # Database table schema
├── middleware/
│   ├── auth.js                  # JWT authentication & authorization
│   └── validator.js             # Input validation
├── models/
│   └── User.js                  # User model (database queries)
├── routes/
│   ├── adminRoutes.js           # Admin endpoints
│   └── userRoutes.js            # User endpoints
├── scripts/
│   └── generatePasswords.js     # Password hash generator
├── utils/
│   ├── bcrypt.js                # Password hashing utilities
│   └── jwt.js                   # JWT token utilities
├── .env                         # Environment variables
├── .gitignore
├── package.json
├── server.js                    # Main application
├── README.md
├── SETUP_GUIDE.md              # Quick setup instructions
├── POSTMAN_COLLECTION.md       # API docs with cURL commands
├── PROJECT_STRUCTURE.md        # Architecture documentation
└── API_SUMMARY.md              # This file
```

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Update Database Credentials
Edit `.env` file:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=xxxxxxx
```

### 3. Create Database Table
Run `database/schema.sql` in your PostgreSQL:
```bash
psql -h localhost -p 5432 -U postgres -d postgres -f database/schema.sql
```

### 4. Start Server
```bash
npm start
```

Server will run on: **http://localhost:3000**

---

## 🔑 Default Login Credentials

**Admin:**
- Email: `admin@example.com`
- Password: `admin123`

**User:**
- Email: `user@example.com`
- Password: `user123`

---

## 📡 API Endpoints Summary

### Admin Endpoints (Base: `/api/admin`)

| Method | Endpoint      | Auth | Description           |
|--------|---------------|------|-----------------------|
| POST   | `/login`      | No   | Admin login           |
| POST   | `/logout`     | Yes  | Admin logout          |
| GET    | `/users`      | Yes  | Get all users         |
| GET    | `/users/:id`  | Yes  | Get user by ID        |
| POST   | `/users`      | Yes  | Create new user       |
| PUT    | `/users/:id`  | Yes  | Update user           |
| DELETE | `/users/:id`  | Yes  | Delete user           |

### User Endpoints (Base: `/api/user`)

| Method | Endpoint    | Auth | Description           |
|--------|-------------|------|-----------------------|
| POST   | `/register` | No   | User registration     |
| POST   | `/login`    | No   | User login            |
| POST   | `/logout`   | Yes  | User logout           |
| GET    | `/profile`  | Yes  | Get own profile       |
| PUT    | `/profile`  | Yes  | Update own profile    |
| DELETE | `/profile`  | Yes  | Delete own account    |

---

## 🧪 Test with cURL

### 1. Admin Login
```bash
curl -X POST http://localhost:3000/api/admin/login -H "Content-Type: application/json" -d "{\"email\":\"admin@example.com\",\"password\":\"admin123\"}"
```

### 2. Get All Users (Admin)
```bash
curl -X GET http://localhost:3000/api/admin/users -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

### 3. User Login
```bash
curl -X POST http://localhost:3000/api/user/login -H "Content-Type: application/json" -d "{\"email\":\"user@example.com\",\"password\":\"user123\"}"
```

### 4. Get Own Profile (User)
```bash
curl -X GET http://localhost:3000/api/user/profile -H "Authorization: Bearer YOUR_USER_TOKEN"
```

**📖 Full cURL commands**: See `POSTMAN_COLLECTION.md`

---

## 🔐 Authentication Flow

1. **Login** → User/Admin sends email + password
2. **Token Generation** → Server creates JWT token
3. **Token Storage** → Token saved in database `active_token` column
4. **Old Token Invalidated** → Previous token cleared (single device)
5. **API Requests** → Client sends: `Authorization: Bearer TOKEN`
6. **Token Verification** → Server checks JWT signature + DB validity
7. **Response** → Success or 403 if token invalidated

---

## 🛡️ Security Features

### Single Device Login Implementation
```
Device 1 Login → Token_A (stored in DB)
Device 2 Login → Token_B (Token_A invalidated)
Device 1 API Call → ❌ 403 Forbidden (Token_A invalid)
Device 2 API Call → ✅ Success (Token_B valid)
```

### Password Security
- Bcrypt hashing (salt rounds: 10)
- Never store plain text passwords
- Secure password comparison

### Role-Based Access
- **Admin**: Full CRUD on all users
- **User**: CRUD only on own profile
- Middleware checks role on each request

---

## 🗄️ Database Schema

```sql
Table: "Users"
- id (SERIAL PRIMARY KEY)
- name (VARCHAR 255)
- profileimage_url (VARCHAR 500)
- email (VARCHAR 255 UNIQUE)
- phone (VARCHAR 20)
- password (VARCHAR 255) -- Hashed with bcrypt
- role (VARCHAR 20) -- 'admin' or 'user'
- active_token (VARCHAR 500) -- Current valid JWT
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

---

## 📦 Dependencies

- **express** - Web framework
- **pg** - PostgreSQL client
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **dotenv** - Environment variables
- **cors** - Cross-origin resource sharing
- **express-validator** - Input validation
- **nodemon** - Development auto-reload

---

## 📚 Documentation Files

| File                      | Description                           |
|---------------------------|---------------------------------------|
| `README.md`               | Project overview & features           |
| `SETUP_GUIDE.md`          | Step-by-step setup instructions       |
| `POSTMAN_COLLECTION.md`   | Complete API docs + cURL commands     |
| `PROJECT_STRUCTURE.md`    | Architecture & flow diagrams          |
| `API_SUMMARY.md`          | This quick reference guide            |

---

## 🎯 What Makes This API Special

1. **Single Device Enforcement**: Token invalidation ensures only one active session
2. **Real Token Validation**: Checks both JWT signature AND database validity
3. **Role Separation**: Clean separation between admin and user capabilities
4. **User Self-Management**: Users can only modify their own data
5. **Complete Documentation**: Every endpoint documented with examples
6. **Production Ready**: Error handling, validation, logging included
7. **Secure by Design**: Bcrypt + JWT + RBAC + Input validation

---

## ✅ API Testing Workflow

### Admin Workflow
```bash
# 1. Login as admin
curl -X POST http://localhost:3000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'

# Save the token from response

# 2. Get all users
curl -X GET http://localhost:3000/api/admin/users \
  -H "Authorization: Bearer YOUR_TOKEN"

# 3. Create a new user
curl -X POST http://localhost:3000/api/admin/users \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"New User","email":"new@example.com","password":"pass123","phone":"1234567890"}'

# 4. Update user
curl -X PUT http://localhost:3000/api/admin/users/3 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name"}'

# 5. Delete user
curl -X DELETE http://localhost:3000/api/admin/users/3 \
  -H "Authorization: Bearer YOUR_TOKEN"

# 6. Logout
curl -X POST http://localhost:3000/api/admin/logout \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### User Workflow
```bash
# 1. Register new user
curl -X POST http://localhost:3000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"pass123","phone":"9876543210"}'

# 2. Login
curl -X POST http://localhost:3000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'

# Save the token

# 3. Get own profile
curl -X GET http://localhost:3000/api/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN"

# 4. Update profile
curl -X PUT http://localhost:3000/api/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"John Smith","phone":"1112223333"}'

# 5. Logout
curl -X POST http://localhost:3000/api/user/logout \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Device Session Test
```bash
# 1. Login from Device 1
curl -X POST http://localhost:3000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"user123"}'
# Save TOKEN_1

# 2. Test API with TOKEN_1 (should work)
curl -X GET http://localhost:3000/api/user/profile \
  -H "Authorization: Bearer TOKEN_1"

# 3. Login from Device 2 (same user)
curl -X POST http://localhost:3000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"user123"}'
# Save TOKEN_2

# 4. Test API with TOKEN_2 (should work)
curl -X GET http://localhost:3000/api/user/profile \
  -H "Authorization: Bearer TOKEN_2"

# 5. Test API with TOKEN_1 (should FAIL - token invalidated)
curl -X GET http://localhost:3000/api/user/profile \
  -H "Authorization: Bearer TOKEN_1"
# Response: 403 Forbidden - "Token has been invalidated"
```

---

## 🎨 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* result data */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

---

## 🔧 Environment Variables

```env
# Server
PORT=3000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=xxxxxxx

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=24h

# Session
MAX_DEVICES=1
```

---

## 🐛 Common Issues & Solutions

### Database Connection Failed
```
Error: Connection refused
Solution: Check PostgreSQL is running and credentials in .env
```

### Token Invalid/Expired
```
Error: 403 Forbidden
Solution: Login again to get a new token
```

### Port Already in Use
```
Error: EADDRINUSE
Solution: Change PORT in .env or kill process on port 3000
```

---

## 📈 Next Steps / Enhancements

1. **File Upload**: Implement actual profile image upload with multer
2. **Email Verification**: Add email verification on registration
3. **Password Reset**: Forgot password functionality
4. **Refresh Tokens**: Implement refresh token mechanism
5. **Rate Limiting**: Add rate limiting for login endpoints
6. **Logging**: Add Winston logger for better logging
7. **Testing**: Add Jest unit tests
8. **Swagger**: Add Swagger/OpenAPI documentation
9. **Docker**: Containerize the application
10. **CI/CD**: Setup automated deployment

---

## 🎓 Code Quality Features

✅ Modular architecture (MVC pattern)
✅ Separation of concerns
✅ Error handling middleware
✅ Input validation
✅ Environment configuration
✅ Security best practices
✅ RESTful design principles
✅ Consistent naming conventions
✅ Comprehensive documentation
✅ Reusable utility functions

---

## 📞 Support

For issues or questions:
1. Check `SETUP_GUIDE.md` for setup help
2. Review `POSTMAN_COLLECTION.md` for API examples
3. Check `PROJECT_STRUCTURE.md` for architecture details
4. Review terminal logs for error details

---

## 🎉 You're All Set!

Your complete Login API is ready to use. Start the server and test the endpoints!

```bash
npm install
npm start
```

Then test with:
```bash
curl http://localhost:3000
```

**Happy Coding! 🚀**

---

*Created: December 5, 2025*
*Tech Stack: Node.js + Express + PostgreSQL + JWT + Bcrypt*
