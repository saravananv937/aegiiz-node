# 🎯 Quick Command Reference Card

## 📦 Installation & Setup
```powershell
# Install dependencies
npm install

# Start server
npm start

# Development mode (auto-reload)
npm run dev

# Generate password hashes
node scripts/generatePasswords.js
```

## 🗄️ Database Setup
```powershell
# Using psql command line
psql -h localhost -p 5432 -U postgres -d postgres -f database/schema.sql

# Or connect and run manually
psql -h localhost -p 5432 -U postgres -d postgres
# Then paste contents of schema.sql
```

## 🔑 Default Credentials
```
Admin: admin@example.com / admin123
User:  user@example.com / user123
```

## 🚀 Quick API Tests

### Health Check
```powershell
curl.exe http://localhost:3000
```

### Admin Login → Get Token
```powershell
curl.exe -X POST http://localhost:3000/api/admin/login -H "Content-Type: application/json" -d "{\"email\":\"admin@example.com\",\"password\":\"admin123\"}"
```

### User Login → Get Token
```powershell
curl.exe -X POST http://localhost:3000/api/user/login -H "Content-Type: application/json" -d "{\"email\":\"user@example.com\",\"password\":\"user123\"}"
```

### Use Token in Requests
```powershell
curl.exe -X GET http://localhost:3000/api/user/profile -H "Authorization: Bearer YOUR_TOKEN"
```

## 📡 All Endpoints (Quick Reference)

### Admin Endpoints
```
POST   /api/admin/login           # Login
POST   /api/admin/logout          # Logout (Auth)
GET    /api/admin/users           # Get all users (Auth)
GET    /api/admin/users/:id       # Get user by ID (Auth)
POST   /api/admin/users           # Create user (Auth)
PUT    /api/admin/users/:id       # Update user (Auth)
DELETE /api/admin/users/:id       # Delete user (Auth)
```

### User Endpoints
```
POST   /api/user/register         # Register
POST   /api/user/login            # Login
POST   /api/user/logout           # Logout (Auth)
GET    /api/user/profile          # Get profile (Auth)
PUT    /api/user/profile          # Update profile (Auth)
DELETE /api/user/profile          # Delete account (Auth)
```

## 🔐 PowerShell Testing Template

### Login and Save Token
```powershell
$body = @{
    email = "user@example.com"
    password = "user123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/user/login" -Method Post -Body $body -ContentType "application/json"
$token = $response.data.token
$headers = @{ "Authorization" = "Bearer $token" }
```

### Make Authenticated Request
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/user/profile" -Method Get -Headers $headers
```

### Update Profile
```powershell
$update = @{
    name = "New Name"
    phone = "1234567890"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/user/profile" -Method Put -Body $update -Headers $headers -ContentType "application/json"
```

## 📂 Project Files

```
Key Files:
├── server.js                    # Main entry point
├── .env                         # Configuration
├── database/schema.sql          # Database setup
├── SETUP_GUIDE.md              # Setup instructions
├── POSTMAN_COLLECTION.md       # All cURL commands
├── TESTING_GUIDE.md            # PowerShell testing
└── API_SUMMARY.md              # Quick overview
```

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Database connection failed | Check PostgreSQL is running & credentials in .env |
| Port 3000 in use | Change PORT in .env or stop other process |
| Token invalid | Login again to get new token |
| Module not found | Run `npm install` |
| Token still valid after logout | Check database connection & active_token column |

## 🔧 Environment Variables (.env)

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=xxxxxxx
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=24h
```

## 📊 Response Format

### Success
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error
```json
{
  "success": false,
  "message": "Error description"
}
```

## 🎯 Common Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Validation error |
| 401 | Unauthorized - Invalid credentials |
| 403 | Forbidden - No permission / Token invalid |
| 404 | Not Found - Resource doesn't exist |
| 409 | Conflict - Resource already exists |
| 500 | Server Error - Internal error |

## 🧪 Testing Workflow

1. **Start Server**: `npm start`
2. **Test Health**: `curl.exe http://localhost:3000`
3. **Admin Login**: Get admin token
4. **Test Admin APIs**: CRUD operations
5. **User Login**: Get user token
6. **Test User APIs**: Profile management
7. **Test Device Session**: Login from "2 devices"

## 📝 Quick Notes

- **Bearer Token**: Always prefix with `Bearer ` in Authorization header
- **Single Device**: New login invalidates previous token
- **Admin vs User**: Admins can manage all users, users only self
- **Password**: Minimum 6 characters
- **Email**: Must be valid format and unique
- **Token Expiry**: 24 hours (default)

## 🎓 Key Features

✅ JWT Authentication
✅ Single device login enforcement
✅ Role-based access (Admin/User)
✅ Password hashing (bcrypt)
✅ Input validation
✅ Token invalidation
✅ RESTful design
✅ PostgreSQL database

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Project overview |
| SETUP_GUIDE.md | Step-by-step setup |
| API_SUMMARY.md | Complete API reference |
| POSTMAN_COLLECTION.md | cURL commands & examples |
| TESTING_GUIDE.md | PowerShell testing scripts |
| PROJECT_STRUCTURE.md | Architecture details |
| QUICK_REFERENCE.md | This file |

## ⚡ One-Line Tests

```powershell
# Admin login
curl.exe -X POST http://localhost:3000/api/admin/login -H "Content-Type: application/json" -d "{\"email\":\"admin@example.com\",\"password\":\"admin123\"}"

# User login
curl.exe -X POST http://localhost:3000/api/user/login -H "Content-Type: application/json" -d "{\"email\":\"user@example.com\",\"password\":\"user123\"}"

# Get profile (replace TOKEN)
curl.exe -X GET http://localhost:3000/api/user/profile -H "Authorization: Bearer TOKEN"

# Update profile (replace TOKEN)
curl.exe -X PUT http://localhost:3000/api/user/profile -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d "{\"name\":\"New Name\"}"
```

---

**Print this page for quick reference! 📄**

*Last Updated: December 5, 2025*
