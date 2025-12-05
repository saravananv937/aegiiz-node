# 🧪 Complete Testing Guide with PowerShell cURL Commands

## ⚠️ Important Note for Windows PowerShell

In PowerShell, cURL commands have different syntax. Use these PowerShell-specific commands:

---

## 🚀 Quick Start

### 1. Start the Server
```powershell
npm start
```

### 2. Test Server Health
```powershell
curl.exe http://localhost:3000
```

---

## 🔐 ADMIN API TESTS

### Test 1: Admin Login
```powershell
$adminLoginBody = @{
    email = "admin@example.com"
    password = "admin123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/admin/login" -Method Post -Body $adminLoginBody -ContentType "application/json"
$adminToken = $response.data.token
Write-Host "Admin Token: $adminToken"
```

**Alternative using curl.exe:**
```powershell
curl.exe -X POST "http://localhost:3000/api/admin/login" -H "Content-Type: application/json" -d '{\"email\":\"admin@example.com\",\"password\":\"admin123\"}'
```

### Test 2: Get All Users (Admin)
```powershell
$headers = @{
    "Authorization" = "Bearer $adminToken"
}
Invoke-RestMethod -Uri "http://localhost:3000/api/admin/users" -Method Get -Headers $headers
```

**Alternative using curl.exe:**
```powershell
curl.exe -X GET "http://localhost:3000/api/admin/users" -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Test 3: Get User by ID (Admin)
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/admin/users/2" -Method Get -Headers $headers
```

**Alternative using curl.exe:**
```powershell
curl.exe -X GET "http://localhost:3000/api/admin/users/2" -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Test 4: Create New User (Admin)
```powershell
$newUserBody = @{
    name = "Test User New"
    email = "newuser@example.com"
    phone = "1234567890"
    password = "password123"
    role = "user"
    profileimage_url = "https://example.com/photo.jpg"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/admin/users" -Method Post -Body $newUserBody -Headers $headers -ContentType "application/json"
```

**Alternative using curl.exe:**
```powershell
curl.exe -X POST "http://localhost:3000/api/admin/users" -H "Authorization: Bearer YOUR_TOKEN_HERE" -H "Content-Type: application/json" -d '{\"name\":\"Test User\",\"email\":\"test@example.com\",\"phone\":\"1234567890\",\"password\":\"pass123\",\"role\":\"user\"}'
```

### Test 5: Update User (Admin)
```powershell
$updateUserBody = @{
    name = "Updated Name"
    phone = "9876543210"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/admin/users/3" -Method Put -Body $updateUserBody -Headers $headers -ContentType "application/json"
```

**Alternative using curl.exe:**
```powershell
curl.exe -X PUT "http://localhost:3000/api/admin/users/3" -H "Authorization: Bearer YOUR_TOKEN_HERE" -H "Content-Type: application/json" -d '{\"name\":\"Updated Name\",\"phone\":\"9998887777\"}'
```

### Test 6: Delete User (Admin)
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/admin/users/3" -Method Delete -Headers $headers
```

**Alternative using curl.exe:**
```powershell
curl.exe -X DELETE "http://localhost:3000/api/admin/users/3" -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Test 7: Admin Logout
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/admin/logout" -Method Post -Headers $headers
```

**Alternative using curl.exe:**
```powershell
curl.exe -X POST "http://localhost:3000/api/admin/logout" -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 👤 USER API TESTS

### Test 1: User Registration
```powershell
$registerBody = @{
    name = "Jane Doe"
    email = "jane@example.com"
    phone = "5556667777"
    password = "password123"
    profileimage_url = "https://example.com/jane.jpg"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/user/register" -Method Post -Body $registerBody -ContentType "application/json"
```

**Alternative using curl.exe:**
```powershell
curl.exe -X POST "http://localhost:3000/api/user/register" -H "Content-Type: application/json" -d '{\"name\":\"Jane Doe\",\"email\":\"jane@example.com\",\"phone\":\"5556667777\",\"password\":\"pass123\"}'
```

### Test 2: User Login
```powershell
$userLoginBody = @{
    email = "user@example.com"
    password = "user123"
} | ConvertTo-Json

$userResponse = Invoke-RestMethod -Uri "http://localhost:3000/api/user/login" -Method Post -Body $userLoginBody -ContentType "application/json"
$userToken = $userResponse.data.token
Write-Host "User Token: $userToken"
```

**Alternative using curl.exe:**
```powershell
curl.exe -X POST "http://localhost:3000/api/user/login" -H "Content-Type: application/json" -d '{\"email\":\"user@example.com\",\"password\":\"user123\"}'
```

### Test 3: Get Own Profile
```powershell
$userHeaders = @{
    "Authorization" = "Bearer $userToken"
}
Invoke-RestMethod -Uri "http://localhost:3000/api/user/profile" -Method Get -Headers $userHeaders
```

**Alternative using curl.exe:**
```powershell
curl.exe -X GET "http://localhost:3000/api/user/profile" -H "Authorization: Bearer YOUR_USER_TOKEN"
```

### Test 4: Update Own Profile
```powershell
$updateProfileBody = @{
    name = "Updated User Name"
    phone = "1112223333"
    profileimage_url = "https://example.com/updated.jpg"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/user/profile" -Method Put -Body $updateProfileBody -Headers $userHeaders -ContentType "application/json"
```

**Alternative using curl.exe:**
```powershell
curl.exe -X PUT "http://localhost:3000/api/user/profile" -H "Authorization: Bearer YOUR_USER_TOKEN" -H "Content-Type: application/json" -d '{\"name\":\"Updated Name\",\"phone\":\"1231231234\"}'
```

### Test 5: User Logout
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/user/logout" -Method Post -Headers $userHeaders
```

**Alternative using curl.exe:**
```powershell
curl.exe -X POST "http://localhost:3000/api/user/logout" -H "Authorization: Bearer YOUR_USER_TOKEN"
```

### Test 6: Delete Own Account (Caution!)
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/user/profile" -Method Delete -Headers $userHeaders
```

**Alternative using curl.exe:**
```powershell
curl.exe -X DELETE "http://localhost:3000/api/user/profile" -H "Authorization: Bearer YOUR_USER_TOKEN"
```

---

## 🔄 SINGLE DEVICE LOGIN TEST

### Complete PowerShell Script for Device Session Testing
```powershell
Write-Host "=== Testing Single Device Login ===" -ForegroundColor Cyan

# Device 1: First Login
Write-Host "`n1. Logging in from Device 1..." -ForegroundColor Yellow
$loginBody1 = @{
    email = "user@example.com"
    password = "user123"
} | ConvertTo-Json

$device1Response = Invoke-RestMethod -Uri "http://localhost:3000/api/user/login" -Method Post -Body $loginBody1 -ContentType "application/json"
$token1 = $device1Response.data.token
Write-Host "   Token 1: $($token1.Substring(0, 20))..." -ForegroundColor Green

# Test with Token 1
Write-Host "`n2. Testing API with Token 1..." -ForegroundColor Yellow
$headers1 = @{ "Authorization" = "Bearer $token1" }
try {
    $profile1 = Invoke-RestMethod -Uri "http://localhost:3000/api/user/profile" -Method Get -Headers $headers1
    Write-Host "   SUCCESS: Token 1 is valid" -ForegroundColor Green
} catch {
    Write-Host "   FAILED: Token 1 is invalid" -ForegroundColor Red
}

# Device 2: Second Login (same user)
Write-Host "`n3. Logging in from Device 2 (same user)..." -ForegroundColor Yellow
$loginBody2 = @{
    email = "user@example.com"
    password = "user123"
} | ConvertTo-Json

$device2Response = Invoke-RestMethod -Uri "http://localhost:3000/api/user/login" -Method Post -Body $loginBody2 -ContentType "application/json"
$token2 = $device2Response.data.token
Write-Host "   Token 2: $($token2.Substring(0, 20))..." -ForegroundColor Green

# Test with Token 2
Write-Host "`n4. Testing API with Token 2..." -ForegroundColor Yellow
$headers2 = @{ "Authorization" = "Bearer $token2" }
try {
    $profile2 = Invoke-RestMethod -Uri "http://localhost:3000/api/user/profile" -Method Get -Headers $headers2
    Write-Host "   SUCCESS: Token 2 is valid" -ForegroundColor Green
} catch {
    Write-Host "   FAILED: Token 2 is invalid" -ForegroundColor Red
}

# Test with Token 1 again (should fail now)
Write-Host "`n5. Testing API with Token 1 again (should fail)..." -ForegroundColor Yellow
try {
    $profile1Again = Invoke-RestMethod -Uri "http://localhost:3000/api/user/profile" -Method Get -Headers $headers1 -ErrorAction Stop
    Write-Host "   UNEXPECTED: Token 1 is still valid (should be invalidated)" -ForegroundColor Red
} catch {
    Write-Host "   EXPECTED: Token 1 has been invalidated ✓" -ForegroundColor Green
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Gray
}

Write-Host "`n=== Single Device Login Test Complete ===" -ForegroundColor Cyan
```

### Save and Run the Complete Test Script
```powershell
# Save this as test-api.ps1
# Run with: .\test-api.ps1
```

---

## 📊 COMPLETE TESTING SCRIPT

Create a file `test-all-endpoints.ps1`:

```powershell
# Complete API Testing Script
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "    LOGIN API - Complete Test Suite   " -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan

# Test 1: Health Check
Write-Host "`n[1] Testing Server Health..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "http://localhost:3000" -Method Get
    Write-Host "    ✓ Server is running" -ForegroundColor Green
} catch {
    Write-Host "    ✗ Server is not running!" -ForegroundColor Red
    exit
}

# Test 2: Admin Login
Write-Host "`n[2] Testing Admin Login..." -ForegroundColor Yellow
$adminLogin = @{
    email = "admin@example.com"
    password = "admin123"
} | ConvertTo-Json

try {
    $adminResponse = Invoke-RestMethod -Uri "http://localhost:3000/api/admin/login" -Method Post -Body $adminLogin -ContentType "application/json"
    $adminToken = $adminResponse.data.token
    Write-Host "    ✓ Admin login successful" -ForegroundColor Green
} catch {
    Write-Host "    ✗ Admin login failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 3: Admin Get All Users
Write-Host "`n[3] Testing Admin - Get All Users..." -ForegroundColor Yellow
$adminHeaders = @{ "Authorization" = "Bearer $adminToken" }
try {
    $users = Invoke-RestMethod -Uri "http://localhost:3000/api/admin/users" -Method Get -Headers $adminHeaders
    Write-Host "    ✓ Retrieved $($users.count) users" -ForegroundColor Green
} catch {
    Write-Host "    ✗ Failed to get users" -ForegroundColor Red
}

# Test 4: User Login
Write-Host "`n[4] Testing User Login..." -ForegroundColor Yellow
$userLogin = @{
    email = "user@example.com"
    password = "user123"
} | ConvertTo-Json

try {
    $userResponse = Invoke-RestMethod -Uri "http://localhost:3000/api/user/login" -Method Post -Body $userLogin -ContentType "application/json"
    $userToken = $userResponse.data.token
    Write-Host "    ✓ User login successful" -ForegroundColor Green
} catch {
    Write-Host "    ✗ User login failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 5: User Get Profile
Write-Host "`n[5] Testing User - Get Own Profile..." -ForegroundColor Yellow
$userHeaders = @{ "Authorization" = "Bearer $userToken" }
try {
    $profile = Invoke-RestMethod -Uri "http://localhost:3000/api/user/profile" -Method Get -Headers $userHeaders
    Write-Host "    ✓ Profile retrieved: $($profile.data.name)" -ForegroundColor Green
} catch {
    Write-Host "    ✗ Failed to get profile" -ForegroundColor Red
}

# Test 6: User Update Profile
Write-Host "`n[6] Testing User - Update Profile..." -ForegroundColor Yellow
$updateBody = @{
    name = "Updated Test User"
    phone = "9999999999"
} | ConvertTo-Json

try {
    $updated = Invoke-RestMethod -Uri "http://localhost:3000/api/user/profile" -Method Put -Body $updateBody -Headers $userHeaders -ContentType "application/json"
    Write-Host "    ✓ Profile updated successfully" -ForegroundColor Green
} catch {
    Write-Host "    ✗ Failed to update profile" -ForegroundColor Red
}

# Test 7: Admin Logout
Write-Host "`n[7] Testing Admin Logout..." -ForegroundColor Yellow
try {
    Invoke-RestMethod -Uri "http://localhost:3000/api/admin/logout" -Method Post -Headers $adminHeaders
    Write-Host "    ✓ Admin logout successful" -ForegroundColor Green
} catch {
    Write-Host "    ✗ Admin logout failed" -ForegroundColor Red
}

# Test 8: User Logout
Write-Host "`n[8] Testing User Logout..." -ForegroundColor Yellow
try {
    Invoke-RestMethod -Uri "http://localhost:3000/api/user/logout" -Method Post -Headers $userHeaders
    Write-Host "    ✓ User logout successful" -ForegroundColor Green
} catch {
    Write-Host "    ✗ User logout failed" -ForegroundColor Red
}

Write-Host "`n======================================" -ForegroundColor Cyan
Write-Host "    All Tests Completed!              " -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
```

### Run the Complete Test
```powershell
.\test-all-endpoints.ps1
```

---

## 🎯 Expected Test Results

### ✅ Successful Response Examples

**Login Success:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { "id": 2, "name": "Test User", ... },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer"
  }
}
```

**Get Profile Success:**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "id": 2,
    "name": "Test User",
    "email": "user@example.com",
    ...
  }
}
```

### ❌ Error Response Examples

**Invalid Credentials:**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

**Token Invalidated:**
```json
{
  "success": false,
  "message": "Token has been invalidated. Please login again from this device."
}
```

**Unauthorized:**
```json
{
  "success": false,
  "message": "Access denied. Admin privileges required."
}
```

---

## 📝 Quick Reference

### Save Token in Variable
```powershell
$token = "YOUR_JWT_TOKEN_HERE"
$headers = @{ "Authorization" = "Bearer $token" }
```

### Make Authenticated Request
```powershell
Invoke-RestMethod -Uri "URL" -Method Get -Headers $headers
```

### Post with JSON Body
```powershell
$body = @{ key = "value" } | ConvertTo-Json
Invoke-RestMethod -Uri "URL" -Method Post -Body $body -ContentType "application/json"
```

---

## 🔍 Debugging Tips

### View Full Response
```powershell
$response = Invoke-RestMethod -Uri "URL" -Method Get
$response | ConvertTo-Json -Depth 10
```

### View HTTP Status Code
```powershell
try {
    $response = Invoke-WebRequest -Uri "URL" -Method Get
    Write-Host "Status Code: $($response.StatusCode)"
} catch {
    Write-Host "Error: $($_.Exception.Response.StatusCode.value__)"
}
```

### Pretty Print JSON
```powershell
$response.data | ConvertTo-Json -Depth 5
```

---

## 📦 Save All Tests in One File

Create `run-tests.ps1`:
```powershell
# Run all tests
Write-Host "Starting all tests..." -ForegroundColor Cyan
.\test-all-endpoints.ps1
Write-Host "`nRunning device session test..." -ForegroundColor Cyan
# Add device session test code here
```

---

## ✅ Testing Checklist

- [ ] Server starts without errors
- [ ] Admin can login
- [ ] Admin can get all users
- [ ] Admin can create user
- [ ] Admin can update user
- [ ] Admin can delete user
- [ ] Admin can logout
- [ ] User can register
- [ ] User can login
- [ ] User can get own profile
- [ ] User can update own profile
- [ ] User can logout
- [ ] User can delete own account
- [ ] Single device login works (token invalidation)
- [ ] User cannot access other users' data
- [ ] Invalid credentials rejected
- [ ] Invalid tokens rejected

---

## 🎓 Pro Tips

1. **Save tokens**: Save tokens in variables for repeated use
2. **Error handling**: Use try-catch blocks
3. **Response inspection**: Use `| ConvertTo-Json` to view full responses
4. **Sequential testing**: Test login first, then authenticated endpoints
5. **Token validation**: Always check if token is still valid after logout

---

**Happy Testing! 🧪**
