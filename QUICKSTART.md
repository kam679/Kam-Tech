# Quick Start Guide

## Prerequisites
1. Install MongoDB or use MongoDB Atlas
2. Get a Google Gemini API key from: https://makersuite.google.com/app/apikey

## Setup Steps

### 1. Create .env file
```bash
cd "d:\واجهات kamtech\stitch_login_registration"
copy .env.example .env
```

### 2. Edit .env file with minimum configuration:
```env
NODE_ENV=development
PORT=5000

# MongoDB (use one of these)
MONGODB_URI=mongodb://localhost:27017/kamtech
# OR for Atlas: mongodb+srv://username:password@cluster.mongodb.net/kamtech

# JWT Secret (any random string)
JWT_SECRET=my_super_secret_jwt_key_12345

# AI Chatbot
GEMINI_API_KEY=your_gemini_api_key_here
AI_SERVICE=gemini

# Client URL
CLIENT_URL=http://localhost:5173
```

### 3. Install dependencies
```bash
npm install
```

### 4. Seed database
```bash
npm run seed
```

### 5. Run the app
```bash
npm run dev
```

## Access the app
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## Test Credentials
- Email: kamal@example.com
- Password: 123456

## Features Available
✅ Login/Register
✅ Marketplace with services
✅ AI Chatbot (click robot icon)
✅ Dark mode
✅ Responsive design

## Next Steps
The remaining pages (Service Detail, User Profile, Booking, Support Chat) are placeholders.
They can be fully implemented based on the existing prototypes.
