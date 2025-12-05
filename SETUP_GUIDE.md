# 🚀 Quick Setup Guide

## Step 1: Install Node.js Dependencies

Open terminal in the project directory and run:

```bash
npm install
```

## Step 2: Configure Database Connection

Update the `.env` file with your PostgreSQL credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=xxxxxxx
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

## Step 3: Create Database Table

### Option A: Using pgAdmin or PostgreSQL GUI
1. Open pgAdmin or your PostgreSQL tool
2. Connect to your database
3. Open the SQL query tool
4. Copy and paste the contents of `database/schema.sql`
5. Execute the SQL script

### Option B: Using Command Line
```bash
psql -h localhost -p 5432 -U postgres -d postgres -f database/schema.sql
```

## Step 4: Generate Password Hashes (Optional)

If you want to create users with custom passwords:

```bash
node scripts/generatePasswords.js
```

## Step 5: Start the Server

```bash
npm start
```

Or for development mode with auto-reload:

```bash
npm run dev
```

## Step 6: Test the API

The server will start at: `http://localhost:3000`

### Test with cURL:

**Health Check:**
```bash
curl http://localhost:3000
```

**Admin Login:**
```bash
curl -X POST http://localhost:3000/api/admin/login -H "Content-Type: application/json" -d "{\"email\":\"admin@example.com\",\"password\":\"admin123\"}"
```

**User Login:**
```bash
curl -X POST http://localhost:3000/api/user/login -H "Content-Type: application/json" -d "{\"email\":\"user@example.com\",\"password\":\"user123\"}"
```

## 📁 Project Structure

```
Login_API/
├── config/
│   └── database.js          # Database connection configuration
├── controllers/
│   ├── adminController.js   # Admin business logic
│   └── userController.js    # User business logic
├── database/
│   └── schema.sql           # Database schema and sample data
├── middleware/
│   ├── auth.js              # JWT authentication middleware
│   └── validator.js         # Request validation middleware
├── models/
│   └── User.js              # User database model
├── routes/
│   ├── adminRoutes.js       # Admin API routes
│   └── userRoutes.js        # User API routes
├── scripts/
│   └── generatePasswords.js # Password hash generator
├── utils/
│   ├── bcrypt.js            # Password hashing utilities
│   └── jwt.js               # JWT token utilities
├── .env                     # Environment variables
├── .gitignore               # Git ignore file
├── package.json             # Node.js dependencies
├── server.js                # Main application entry point
├── README.md                # Project documentation
├── POSTMAN_COLLECTION.md    # API documentation & cURL commands
└── SETUP_GUIDE.md           # This file
```

## 🔐 Default Credentials

**Admin:**
- Email: `admin@example.com`
- Password: `admin123`

**User:**
- Email: `user@example.com`
- Password: `user123`

## ✅ Verification Checklist

- [ ] Node.js installed (v14 or higher)
- [ ] PostgreSQL installed and running
- [ ] Database credentials configured in `.env`
- [ ] Database table created using `schema.sql`
- [ ] Dependencies installed (`npm install`)
- [ ] Server starts without errors (`npm start`)
- [ ] Admin login works
- [ ] User login works
- [ ] JWT tokens are generated

## 🐛 Troubleshooting

### Issue: Cannot connect to database
- Check if PostgreSQL is running
- Verify database credentials in `.env`
- Ensure database exists: `postgres`

### Issue: Module not found
- Run: `npm install`
- Delete `node_modules` and run `npm install` again

### Issue: Port already in use
- Change PORT in `.env` to a different port (e.g., 3001)
- Or stop the process using port 3000

### Issue: JWT token invalid
- Check JWT_SECRET in `.env`
- Ensure you're using the Bearer token format: `Bearer YOUR_TOKEN`

## 📚 Additional Resources

- Full API documentation: `POSTMAN_COLLECTION.md`
- cURL commands for all endpoints: `POSTMAN_COLLECTION.md`
- Database schema: `database/schema.sql`

## 🎯 Next Steps

1. Test all API endpoints using Postman or cURL
2. Customize the JWT_SECRET in production
3. Add rate limiting for production
4. Implement file upload for profile images
5. Add email verification
6. Implement password reset functionality

---

**Need Help?** Check the error logs in the terminal for detailed error messages.
