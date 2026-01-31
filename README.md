# Kam Tech - Service Marketplace Platform

<div align="center">

![Kam Tech](https://img.shields.io/badge/Kam%20Tech-Service%20Marketplace-0066FF?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**منصة سوق الخدمات الشاملة مع شات بوت ذكي ودردشة فورية**

[English](#english) | [العربية](#arabic)

</div>

---

## <a name="english"></a>🌟 Features

- 🔐 **Secure Authentication** - JWT-based user authentication and authorization
- 🛍️ **Service Marketplace** - Browse and book various services
- 💬 **Real-time Chat** - Socket.io powered instant messaging
- 🤖 **AI Chatbot** - Intelligent assistant powered by Google Gemini/OpenAI
- 💳 **Payment Integration** - Stripe payment processing
- ⭐ **Reviews & Ratings** - Service review system
- 📱 **Responsive Design** - Mobile-first design with dark mode
- 🔒 **Secure** - Bank-grade encryption and security measures

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Google Gemini API key (for chatbot)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/kam-tech.git
cd kam-tech
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kamtech
JWT_SECRET=your_jwt_secret_here
GEMINI_API_KEY=your_gemini_api_key
AI_SERVICE=gemini
CLIENT_URL=http://localhost:5173
```

4. **Seed the database**
```bash
npm run seed
```

5. **Run the application**
```bash
npm run dev
```

Visit: http://localhost:5173

### Default Credentials
```
Email: kamal@example.com
Password: 123456
```

## 🛠️ Tech Stack

### Backend
- **Node.js** & **Express.js** - Server framework
- **MongoDB** & **Mongoose** - Database
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **Stripe** - Payment processing
- **Google Gemini** - AI chatbot

### Frontend
- **React 18** - UI framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Socket.io Client** - Real-time features

## 📁 Project Structure

```
kam-tech/
├── config/              # Configuration files
│   ├── database.js      # MongoDB connection
│   └── chatbot.js       # AI chatbot setup
├── middleware/          # Express middleware
│   ├── auth.js          # Authentication
│   └── errorHandler.js  # Error handling
├── models/              # Mongoose models
│   ├── User.js
│   ├── Service.js
│   ├── Booking.js
│   ├── Payment.js
│   ├── Message.js
│   └── Review.js
├── routes/              # API routes
│   ├── auth.js
│   ├── services.js
│   ├── bookings.js
│   ├── payments.js
│   ├── messages.js
│   ├── chatbot.js
│   ├── users.js
│   └── reviews.js
├── src/                 # React frontend
│   ├── components/
│   ├── contexts/
│   ├── pages/
│   ├── services/
│   └── App.jsx
├── scripts/
│   └── seedDatabase.js  # Database seeding
└── server.js            # Main server file
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service by ID
- `GET /api/services/category/:category` - Get services by category

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/user/:userId` - Get user bookings
- `PATCH /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

### Chatbot
- `POST /api/chatbot/query` - Send message to AI
- `GET /api/chatbot/suggestions` - Get suggested questions

[View full API documentation](./docs/API.md)

## 🎨 Screenshots

### Login Screen
![Login](./screenshots/login.png)

### Marketplace
![Marketplace](./screenshots/marketplace.png)

### AI Chatbot
![Chatbot](./screenshots/chatbot.png)

## 🔧 Development

```bash
# Run backend only
npm run server

# Run frontend only
npm run client

# Run both (development)
npm run dev

# Build for production
npm run build
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Contributors

- **Your Name** - Initial work

## 🙏 Acknowledgments

- Google Gemini for AI capabilities
- Stripe for payment processing
- MongoDB for database solutions

---

## <a name="arabic"></a>🌟 المميزات

- 🔐 **مصادقة آمنة** - نظام مصادقة مستخدمين بتقنية JWT
- 🛍️ **سوق الخدمات** - تصفح وحجز مختلف الخدمات
- 💬 **دردشة فورية** - رسائل فورية بتقنية Socket.io
- 🤖 **شات بوت ذكي** - مساعد ذكي مدعوم بـ Google Gemini/OpenAI
- 💳 **معالجة الدفع** - دفع آمن عبر Stripe
- ⭐ **التقييمات والمراجعات** - نظام تقييم الخدمات
- 📱 **تصميم متجاوب** - تصميم يعمل على جميع الأجهزة مع الوضع الليلي
- 🔒 **آمن** - تشفير وأمان بمستوى البنوك

## 🚀 البدء السريع

### المتطلبات

- Node.js (الإصدار 18 أو أحدث)
- MongoDB (محلي أو Atlas)
- مفتاح Google Gemini API (للشات بوت)

### التثبيت

1. **استنساخ المشروع**
```bash
git clone https://github.com/yourusername/kam-tech.git
cd kam-tech
```

2. **تثبيت المكتبات**
```bash
npm install
```

3. **إعداد متغيرات البيئة**
```bash
cp .env.example .env
```

عدّل ملف `.env` وأضف بياناتك:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kamtech
JWT_SECRET=your_jwt_secret_here
GEMINI_API_KEY=your_gemini_api_key
AI_SERVICE=gemini
CLIENT_URL=http://localhost:5173
```

4. **إنشاء البيانات التجريبية**
```bash
npm run seed
```

5. **تشغيل التطبيق**
```bash
npm run dev
```

زيارة: http://localhost:5173

### بيانات الدخول الافتراضية
```
البريد: kamal@example.com
كلمة المرور: 123456
```

## 🛠️ التقنيات المستخدمة

### الخادم (Backend)
- **Node.js** و **Express.js** - إطار عمل الخادم
- **MongoDB** و **Mongoose** - قاعدة البيانات
- **Socket.io** - التواصل الفوري
- **JWT** - المصادقة
- **Stripe** - معالجة الدفع
- **Google Gemini** - الشات بوت الذكي

### الواجهة (Frontend)
- **React 18** - إطار عمل الواجهة
- **React Router** - التنقل
- **Tailwind CSS** - التصميم
- **Axios** - طلبات HTTP
- **Socket.io Client** - الميزات الفورية

## 📞 الدعم

للمساعدة أو الإبلاغ عن مشاكل، يرجى فتح [issue](https://github.com/yourusername/kam-tech/issues)

## 🔄 التحديثات القادمة

- [ ] تطبيق الهاتف المحمول
- [ ] لوحة تحكم المسؤول
- [ ] إشعارات فورية
- [ ] دعم لغات إضافية
- [ ] تحليلات متقدمة

---

<div align="center">

**صُنع بـ ❤️ في اليمن**

[⬆ العودة للأعلى](#kam-tech---service-marketplace-platform)

</div>
