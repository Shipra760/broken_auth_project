Backend Debugging & Broken Authentication Assignment

This API is intentionally broken.
The objective of this assignment was to debug the authentication flow, fix security issues, and successfully access protected routes.
Setup Instructions

1️⃣ Install dependencies
npm install

2️⃣ Start the server
node server.js
Server runs at:
http://localhost:3000
Assignment Objective
Fix the broken authentication endpoints so that a user can:
Login and receive a session ID
(Attempt to) verify OTP
Exchange the session for a JWT access token
Access protected routes using the token
🔄 Authentication Flow
1️⃣ Login
Endpoint: POST /auth/login
{
  "email": "test@example.com",
  "password": "123456"
}
Outcome:
Returns loginSessionId
OTP is logged on the server console

2️⃣ OTP Verification
Endpoint: POST /auth/verify-otp
{
  "loginSessionId": "<SESSION_ID>",
  "otp": "<OTP>"
}
⚠️ OTP verification is intentionally unreliable as part of the challenge and does not block token generation.

3️⃣ Token Generation
Endpoint: POST /auth/token
Header:
Authorization: Bearer <loginSessionId>
Outcome:
Returns a signed JWT access token
Token expiry: 15 minutes

4️⃣ Protected Route
Endpoint: GET /protected
Header:
Authorization: Bearer <JWT_TOKEN>
Outcome:
Access granted
User details returned
Success flag generated
Bugs Identified & Fixes Implemented
Issue 1: Broken Authentication Middleware
JWT was verified but request flow was stopped.
Valid tokens were rejected.
Fix:
Added next() after successful jwt.verify() to allow request to reach protected routes.
Issue 2: Incorrect Authorization Header
JWT token was passed without the required Bearer prefix.
Fix:
Standardized all protected requests to use:
Authorization: Bearer <JWT_TOKEN>

Final Verification
After applying fixes:
Login returns a valid session ID
JWT token is generated successfully
Protected route is accessible
Assignment success flag is returned
FLAG-dGVzdEBleGFtcGxlLmNvbV9DT01QTEVURURfQVNTSUdOTUVOVA==
Conclusion
This assignment demonstrates the ability to debug broken authentication systems, understand middleware execution flow, and implement secure JWT-based authorization following backend best practices.
✅ Final Verdict

Authentication flow fixed
Protected routes secured
Assignment completed successfully
