# 📁 Complete File Tree

```
Login_API/
│
├── 📄 Root Files (Configuration & Main)
│   ├── .env                          # Environment variables (DB, JWT config)
│   ├── .gitignore                    # Git ignore patterns
│   ├── package.json                  # NPM dependencies & scripts
│   ├── server.js                     # Main application entry point
│   │
│   ├── README.md                     # Project overview & introduction
│   ├── SETUP_GUIDE.md               # Step-by-step setup instructions
│   ├── API_SUMMARY.md               # Complete API reference guide
│   ├── POSTMAN_COLLECTION.md        # cURL commands & Postman examples
│   ├── TESTING_GUIDE.md             # PowerShell testing scripts
│   ├── PROJECT_STRUCTURE.md         # Architecture & flow diagrams
│   ├── QUICK_REFERENCE.md           # Quick command reference card
│   ├── PROJECT_COMPLETE.md          # Project completion summary
│   └── FILE_TREE.md                 # This file tree visualization
│
├── 📂 config/
│   └── database.js                   # PostgreSQL connection pool config
│
├── 📂 controllers/
│   ├── adminController.js            # Admin business logic
│   │   ├── adminLogin()              #   - Admin authentication
│   │   ├── getAllUsers()             #   - Fetch all users
│   │   ├── getUserById()             #   - Fetch user by ID
│   │   ├── createUser()              #   - Create new user
│   │   ├── updateUserByAdmin()       #   - Update any user
│   │   ├── deleteUser()              #   - Delete any user
│   │   └── adminLogout()             #   - Admin logout
│   │
│   └── userController.js             # User business logic
│       ├── userLogin()               #   - User authentication
│       ├── userRegister()            #   - New user registration
│       ├── getOwnProfile()           #   - Get own profile
│       ├── updateOwnProfile()        #   - Update own profile
│       ├── deleteOwnAccount()        #   - Delete own account
│       └── userLogout()              #   - User logout
│
├── 📂 database/
│   └── schema.sql                    # Database schema & sample data
│       ├── CREATE TABLE Users        #   - Table definition with all fields
│       ├── CREATE INDEXES            #   - Performance indexes (email, role)
│       ├── INSERT admin user         #   - Default admin account
│       └── INSERT sample user        #   - Default user account
│
├── 📂 middleware/
│   ├── auth.js                       # Authentication & Authorization
│   │   ├── authenticateToken()       #   - Verify JWT token & DB validity
│   │   ├── isAdmin()                 #   - Check if user has admin role
│   │   └── isOwnerOrAdmin()          #   - Check ownership or admin
│   │
│   └── validator.js                  # Input validation rules
│       ├── validate()                #   - Validation error handler
│       ├── loginValidation           #   - Email & password validation
│       ├── registerValidation        #   - Registration field validation
│       ├── updateValidation          #   - Update field validation
│       └── idValidation              #   - ID parameter validation
│
├── 📂 models/
│   └── User.js                       # User database model
│       ├── findByEmail()             #   - Find user by email
│       ├── findById()                #   - Find user by ID
│       ├── findAll()                 #   - Get all users
│       ├── create()                  #   - Create new user record
│       ├── update()                  #   - Update user record
│       ├── delete()                  #   - Delete user record
│       ├── updateToken()             #   - Save active JWT token
│       ├── clearToken()              #   - Remove active token
│       └── verifyActiveToken()       #   - Verify token is active
│
├── 📂 routes/
│   ├── adminRoutes.js                # Admin API route definitions
│   │   ├── POST   /login             #   - Admin login endpoint
│   │   ├── POST   /logout            #   - Admin logout endpoint
│   │   ├── GET    /users             #   - Get all users endpoint
│   │   ├── GET    /users/:id         #   - Get user by ID endpoint
│   │   ├── POST   /users             #   - Create user endpoint
│   │   ├── PUT    /users/:id         #   - Update user endpoint
│   │   └── DELETE /users/:id         #   - Delete user endpoint
│   │
│   └── userRoutes.js                 # User API route definitions
│       ├── POST   /register          #   - User registration endpoint
│       ├── POST   /login             #   - User login endpoint
│       ├── POST   /logout            #   - User logout endpoint
│       ├── GET    /profile           #   - Get profile endpoint
│       ├── PUT    /profile           #   - Update profile endpoint
│       └── DELETE /profile           #   - Delete account endpoint
│
├── 📂 scripts/
│   └── generatePasswords.js          # Bcrypt password hash generator
│       └── generateHashedPasswords() #   - Generate hashes for testing
│
└── 📂 utils/
    ├── bcrypt.js                     # Password hashing utilities
    │   ├── hashPassword()            #   - Hash plain text password
    │   └── comparePassword()         #   - Verify password against hash
    │
    └── jwt.js                        # JWT token utilities
        ├── generateToken()           #   - Create JWT token
        └── verifyToken()             #   - Decode & verify JWT token
```

---

## 📊 File Statistics

| Category | Count | Description |
|----------|-------|-------------|
| **Total Files** | 28 | All files in project |
| **Code Files** | 15 | .js files with code |
| **Documentation** | 9 | .md documentation files |
| **Config Files** | 3 | .env, .gitignore, package.json |
| **SQL Files** | 1 | Database schema |
| **Folders** | 9 | Directory structure |

---

## 🗂️ Files by Type

### JavaScript Files (.js) - 15 files
```
server.js                  # Main application (200+ lines)
config/database.js         # DB connection (30+ lines)
controllers/adminController.js   # Admin logic (250+ lines)
controllers/userController.js    # User logic (230+ lines)
middleware/auth.js         # Authentication (90+ lines)
middleware/validator.js    # Validation (80+ lines)
models/User.js            # User model (110+ lines)
routes/adminRoutes.js     # Admin routes (30+ lines)
routes/userRoutes.js      # User routes (30+ lines)
scripts/generatePasswords.js    # Password gen (30+ lines)
utils/bcrypt.js           # Bcrypt utils (20+ lines)
utils/jwt.js              # JWT utils (25+ lines)
```

### Documentation Files (.md) - 9 files
```
README.md                 # Project overview (80+ lines)
SETUP_GUIDE.md           # Setup instructions (150+ lines)
API_SUMMARY.md           # API reference (500+ lines)
POSTMAN_COLLECTION.md    # cURL commands (700+ lines)
TESTING_GUIDE.md         # Testing scripts (600+ lines)
PROJECT_STRUCTURE.md     # Architecture (500+ lines)
QUICK_REFERENCE.md       # Quick reference (300+ lines)
PROJECT_COMPLETE.md      # Completion summary (400+ lines)
FILE_TREE.md             # This file (300+ lines)
```

### Configuration Files - 3 files
```
.env                     # Environment variables
.gitignore               # Git ignore patterns
package.json             # NPM configuration
```

### Database Files - 1 file
```
database/schema.sql      # PostgreSQL schema (60+ lines)
```

---

## 📈 Code Metrics

```
Estimated Total Lines:    ~3,500+
JavaScript Code:          ~1,500+ lines
Documentation:            ~2,000+ lines
SQL:                      ~60 lines

Functions/Methods:        ~33
API Endpoints:            13 (7 admin + 6 user)
Database Queries:         9 in User model
Middleware:               7 functions
Validation Rules:         4 sets
```

---

## 🎯 File Purposes

### Core Application Files
- `server.js` - Express app setup, middleware, routes, error handling
- `config/database.js` - PostgreSQL connection pool management

### Business Logic (Controllers)
- `controllers/adminController.js` - Admin CRUD operations on all users
- `controllers/userController.js` - User CRUD operations on own data

### Data Access (Models)
- `models/User.js` - Database queries for user operations

### Routing
- `routes/adminRoutes.js` - Admin endpoint definitions
- `routes/userRoutes.js` - User endpoint definitions

### Security (Middleware)
- `middleware/auth.js` - JWT authentication & authorization
- `middleware/validator.js` - Input validation rules

### Utilities
- `utils/jwt.js` - JWT token generation & verification
- `utils/bcrypt.js` - Password hashing & comparison

### Database
- `database/schema.sql` - Table creation & sample data

### Scripts
- `scripts/generatePasswords.js` - Generate bcrypt hashes for testing

### Documentation (Critical for Understanding)
- `README.md` - Start here for project overview
- `SETUP_GUIDE.md` - Follow for initial setup
- `API_SUMMARY.md` - Reference for API usage
- `POSTMAN_COLLECTION.md` - Copy cURL commands from here
- `TESTING_GUIDE.md` - PowerShell testing examples
- `PROJECT_STRUCTURE.md` - Understand architecture
- `QUICK_REFERENCE.md` - Quick command lookup
- `PROJECT_COMPLETE.md` - Project summary
- `FILE_TREE.md` - File organization (this file)

---

## 🔍 How to Navigate This Project

### For Setup:
1. Read `SETUP_GUIDE.md`
2. Check `.env` configuration
3. Run `database/schema.sql`
4. Start `server.js`

### For API Usage:
1. Read `API_SUMMARY.md`
2. Copy commands from `POSTMAN_COLLECTION.md`
3. Test with `TESTING_GUIDE.md`

### For Understanding:
1. Read `PROJECT_STRUCTURE.md` for architecture
2. Check `server.js` for app flow
3. Review `routes/` for endpoints
4. Examine `controllers/` for logic

### For Development:
1. Modify `controllers/` for business logic
2. Update `models/` for database queries
3. Add routes in `routes/`
4. Update `middleware/` for security

---

## 🎨 Color Legend (for terminal display)

```
📄 - Documentation/Config file
📂 - Folder/Directory
📊 - Data/Model file
🔧 - Utility/Helper file
🛡️ - Security/Middleware file
🎮 - Controller/Logic file
🛣️ - Route/Endpoint file
⚙️ - Configuration file
💾 - Database file
```

---

## 📦 Package.json Dependencies Tree

```
Login_API/
└── package.json
    ├── express (Web Framework)
    ├── pg (PostgreSQL Client)
    │   └── pg-connection-string
    ├── bcryptjs (Password Hashing)
    ├── jsonwebtoken (JWT Auth)
    ├── dotenv (Environment Config)
    ├── cors (CORS Middleware)
    ├── express-validator (Input Validation)
    │   └── validator
    ├── multer (File Upload)
    │   └── busboy
    └── nodemon (Dev Auto-reload) [devDependency]
```

---

## 🗄️ Database Schema Structure

```
Database: postgres
└── Table: "Users"
    ├── Columns (10)
    │   ├── id (SERIAL PRIMARY KEY)
    │   ├── name (VARCHAR 255, NOT NULL)
    │   ├── profileimage_url (VARCHAR 500)
    │   ├── email (VARCHAR 255, UNIQUE, NOT NULL)
    │   ├── phone (VARCHAR 20)
    │   ├── password (VARCHAR 255, NOT NULL)
    │   ├── role (VARCHAR 20, CHECK, DEFAULT 'user')
    │   ├── active_token (VARCHAR 500)
    │   ├── created_at (TIMESTAMP, DEFAULT NOW)
    │   └── updated_at (TIMESTAMP, DEFAULT NOW)
    │
    ├── Indexes (2)
    │   ├── idx_users_email (email)
    │   └── idx_users_role (role)
    │
    └── Sample Data (2 rows)
        ├── admin@example.com (role: admin)
        └── user@example.com (role: user)
```

---

## 🔗 File Dependencies Graph

```
server.js
├── requires: express, cors, dotenv
├── imports: routes/adminRoutes
├── imports: routes/userRoutes
└── starts Express server

routes/adminRoutes.js
├── imports: controllers/adminController
├── imports: middleware/auth
├── imports: middleware/validator
└── defines 7 endpoints

routes/userRoutes.js
├── imports: controllers/userController
├── imports: middleware/auth
├── imports: middleware/validator
└── defines 6 endpoints

controllers/adminController.js
├── imports: models/User
├── imports: utils/bcrypt
├── imports: utils/jwt
└── implements 7 functions

controllers/userController.js
├── imports: models/User
├── imports: utils/bcrypt
├── imports: utils/jwt
└── implements 6 functions

models/User.js
├── imports: config/database
└── implements 9 database functions

middleware/auth.js
├── imports: jsonwebtoken
├── imports: models/User
└── implements 3 middleware functions

middleware/validator.js
├── imports: express-validator
└── implements 5 validation sets

utils/jwt.js
├── imports: jsonwebtoken
└── implements 2 JWT functions

utils/bcrypt.js
├── imports: bcryptjs
└── implements 2 password functions

config/database.js
├── imports: pg (Pool)
├── imports: dotenv
└── exports PostgreSQL pool
```

---

## 🎓 Learning Path Through Files

### Beginner Path:
1. `README.md` - Understand what this is
2. `SETUP_GUIDE.md` - Get it running
3. `QUICK_REFERENCE.md` - Learn basic commands
4. `POSTMAN_COLLECTION.md` - Test endpoints

### Intermediate Path:
5. `server.js` - See how Express works
6. `routes/userRoutes.js` - Understand routing
7. `controllers/userController.js` - See business logic
8. `models/User.js` - Learn database queries

### Advanced Path:
9. `middleware/auth.js` - JWT authentication
10. `utils/jwt.js` & `utils/bcrypt.js` - Security
11. `PROJECT_STRUCTURE.md` - Architecture
12. `TESTING_GUIDE.md` - Testing strategies

---

**This file tree shows every single file in your project!** 🎉

*Total: 28 files organized in 9 folders*
*Ready to run with: `npm install` → `npm start`*
