# API Documentation - Postman Collection & cURL Commands

Base URL: `http://localhost:3000`

---

## 📋 Table of Contents
1. [Admin Endpoints](#admin-endpoints)
2. [User Endpoints](#user-endpoints)
3. [Setup Instructions](#setup-instructions)

---

## 🔐 Admin Endpoints

### 1. Admin Login
**POST** `/api/admin/login`

Login as admin and get JWT token. Previous tokens will be invalidated.

**cURL Command:**
```bash
curl -X POST http://localhost:3000/api/admin/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@example.com\",\"password\":\"admin123\"}"
```

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Admin login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "Admin User",
      "email": "admin@example.com",
      "phone": "1234567890",
      "role": "admin",
      "profileimage_url": null
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer"
  }
}
```

---

### 2. Get All Users (Admin Only)
**GET** `/api/admin/users`

Retrieve all users in the system.

**cURL Command:**
```bash
curl -X GET http://localhost:3000/api/admin/users ^
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "count": 2,
  "data": [
    {
      "id": 1,
      "name": "Admin User",
      "profileimage_url": null,
      "email": "admin@example.com",
      "phone": "1234567890",
      "role": "admin",
      "created_at": "2025-12-05T10:00:00.000Z",
      "updated_at": "2025-12-05T10:00:00.000Z"
    },
    {
      "id": 2,
      "name": "Test User",
      "profileimage_url": null,
      "email": "user@example.com",
      "phone": "9876543210",
      "role": "user",
      "created_at": "2025-12-05T10:00:00.000Z",
      "updated_at": "2025-12-05T10:00:00.000Z"
    }
  ]
}
```

---

### 3. Get User by ID (Admin Only)
**GET** `/api/admin/users/:id`

Get details of a specific user by ID.

**cURL Command:**
```bash
curl -X GET http://localhost:3000/api/admin/users/2 ^
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "id": 2,
    "name": "Test User",
    "profileimage_url": null,
    "email": "user@example.com",
    "phone": "9876543210",
    "role": "user",
    "created_at": "2025-12-05T10:00:00.000Z",
    "updated_at": "2025-12-05T10:00:00.000Z"
  }
}
```

---

### 4. Create User (Admin Only)
**POST** `/api/admin/users`

Create a new user account.

**cURL Command:**
```bash
curl -X POST http://localhost:3000/api/admin/users ^
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"John Doe\",\"email\":\"john@example.com\",\"phone\":\"1112223333\",\"password\":\"password123\",\"role\":\"user\",\"profileimage_url\":\"https://example.com/photo.jpg\"}"
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1112223333",
  "password": "password123",
  "role": "user",
  "profileimage_url": "https://example.com/photo.jpg"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": 3,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1112223333",
    "role": "user",
    "profileimage_url": "https://example.com/photo.jpg",
    "created_at": "2025-12-05T10:30:00.000Z"
  }
}
```

---

### 5. Update User (Admin Only)
**PUT** `/api/admin/users/:id`

Update user details.

**cURL Command:**
```bash
curl -X PUT http://localhost:3000/api/admin/users/3 ^
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"John Smith\",\"phone\":\"9998887777\"}"
```

**Request Body:**
```json
{
  "name": "John Smith",
  "phone": "9998887777",
  "email": "johnsmith@example.com",
  "profileimage_url": "https://example.com/newphoto.jpg"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": 3,
    "name": "John Smith",
    "email": "johnsmith@example.com",
    "phone": "9998887777",
    "role": "user",
    "profileimage_url": "https://example.com/newphoto.jpg",
    "updated_at": "2025-12-05T11:00:00.000Z"
  }
}
```

---

### 6. Delete User (Admin Only)
**DELETE** `/api/admin/users/:id`

Delete a user account.

**cURL Command:**
```bash
curl -X DELETE http://localhost:3000/api/admin/users/3 ^
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": {
    "id": 3
  }
}
```

---

### 7. Admin Logout
**POST** `/api/admin/logout`

Logout and invalidate current token.

**cURL Command:**
```bash
curl -X POST http://localhost:3000/api/admin/logout ^
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## 👤 User Endpoints

### 1. User Registration
**POST** `/api/user/register`

Register a new user account.

**cURL Command:**
```bash
curl -X POST http://localhost:3000/api/user/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Jane Doe\",\"email\":\"jane@example.com\",\"phone\":\"5556667777\",\"password\":\"password123\",\"profileimage_url\":\"https://example.com/jane.jpg\"}"
```

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "5556667777",
  "password": "password123",
  "profileimage_url": "https://example.com/jane.jpg"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 4,
    "name": "Jane Doe",
    "email": "jane@example.com",
    "phone": "5556667777",
    "role": "user",
    "profileimage_url": "https://example.com/jane.jpg",
    "created_at": "2025-12-05T12:00:00.000Z"
  }
}
```

---

### 2. User Login
**POST** `/api/user/login`

Login as user and get JWT token. Previous tokens will be invalidated.

**cURL Command:**
```bash
curl -X POST http://localhost:3000/api/user/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"user@example.com\",\"password\":\"user123\"}"
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "user123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 2,
      "name": "Test User",
      "email": "user@example.com",
      "phone": "9876543210",
      "role": "user",
      "profileimage_url": null
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer"
  }
}
```

---

### 3. Get Own Profile
**GET** `/api/user/profile`

Get current user's profile information.

**cURL Command:**
```bash
curl -X GET http://localhost:3000/api/user/profile ^
  -H "Authorization: Bearer YOUR_USER_TOKEN"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "id": 2,
    "name": "Test User",
    "profileimage_url": null,
    "email": "user@example.com",
    "phone": "9876543210",
    "role": "user",
    "created_at": "2025-12-05T10:00:00.000Z",
    "updated_at": "2025-12-05T10:00:00.000Z"
  }
}
```

---

### 4. Update Own Profile
**PUT** `/api/user/profile`

Update current user's profile.

**cURL Command:**
```bash
curl -X PUT http://localhost:3000/api/user/profile ^
  -H "Authorization: Bearer YOUR_USER_TOKEN" ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Updated Name\",\"phone\":\"1231231234\"}"
```

**Request Body:**
```json
{
  "name": "Updated Name",
  "phone": "1231231234",
  "email": "newemail@example.com",
  "profileimage_url": "https://example.com/updated.jpg"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "id": 2,
    "name": "Updated Name",
    "email": "newemail@example.com",
    "phone": "1231231234",
    "role": "user",
    "profileimage_url": "https://example.com/updated.jpg",
    "updated_at": "2025-12-05T13:00:00.000Z"
  }
}
```

---

### 5. Delete Own Account
**DELETE** `/api/user/profile`

Delete current user's account.

**cURL Command:**
```bash
curl -X DELETE http://localhost:3000/api/user/profile ^
  -H "Authorization: Bearer YOUR_USER_TOKEN"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Account deleted successfully"
}
```

---

### 6. User Logout
**POST** `/api/user/logout`

Logout and invalidate current token.

**cURL Command:**
```bash
curl -X POST http://localhost:3000/api/user/logout ^
  -H "Authorization: Bearer YOUR_USER_TOKEN"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## 🔧 Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Update `.env` file with your database credentials:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=xxxxxxx
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

### 3. Setup Database
Run the SQL script in `database/schema.sql` to create the Users table and insert sample data.

### 4. Start Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

---

## 🔑 Authentication Flow

1. **Login** - User/Admin logs in with email and password
2. **Token Generation** - Server generates JWT token and stores it in database
3. **Token Invalidation** - Previous token is invalidated (single device login)
4. **API Requests** - Include token in Authorization header: `Bearer YOUR_TOKEN`
5. **Token Verification** - Server verifies token on each request
6. **Logout** - Token is cleared from database

---

## 🛡️ Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Bcrypt with salt rounds
- **Single Device Login** - Only one active token per user
- **Token Invalidation** - Previous tokens invalidated on new login
- **Role-Based Access** - Admin and User roles with different permissions
- **Input Validation** - Request validation using express-validator

---

## 📝 Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Please provide a valid email",
      "param": "email",
      "location": "body"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Token has been invalidated. Please login again from this device."
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "User not found"
}
```

### 409 Conflict
```json
{
  "success": false,
  "message": "User with this email already exists"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Server error",
  "error": "Error details..."
}
```

---

## 🧪 Testing Workflow

### Admin Workflow
1. Login as admin: `POST /api/admin/login`
2. Get all users: `GET /api/admin/users`
3. Create a user: `POST /api/admin/users`
4. Update user: `PUT /api/admin/users/:id`
5. Delete user: `DELETE /api/admin/users/:id`
6. Logout: `POST /api/admin/logout`

### User Workflow
1. Register: `POST /api/user/register`
2. Login: `POST /api/user/login`
3. Get profile: `GET /api/user/profile`
4. Update profile: `PUT /api/user/profile`
5. Logout: `POST /api/user/logout`

### Device Session Testing
1. Login from Device 1 (get TOKEN_1)
2. Make API call with TOKEN_1 ✓ (Success)
3. Login from Device 2 (get TOKEN_2)
4. Make API call with TOKEN_2 ✓ (Success)
5. Make API call with TOKEN_1 ✗ (Fails - Token invalidated)

---

## 📮 Postman Collection Import

You can import these cURL commands directly into Postman:
1. Open Postman
2. Click "Import" button
3. Select "Raw text"
4. Paste any cURL command
5. Click "Continue" and "Import"

Or create a new collection and add requests manually using the endpoints above.

---

## 🎯 Notes

- Replace `YOUR_ADMIN_TOKEN` and `YOUR_USER_TOKEN` with actual JWT tokens received from login
- Default admin credentials: `admin@example.com` / `admin123`
- Default user credentials: `user@example.com` / `user123`
- All timestamps are in ISO 8601 format (UTC)
- Phone validation accepts international formats
- Profile image URL is optional
