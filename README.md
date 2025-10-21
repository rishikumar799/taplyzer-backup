# Taplyzer - Smart Business Cards Platform

**Taplyzer** is a next-generation smart NFC business card and digital networking platform that helps users "Tap. Connect. Grow."

## 🌟 Features

### Landing Page
- **Hero Section**: Premium glassmorphic design with sky blue gradient
- **How It Works**: 3-step process visualization with images
- **Product Tiers**: Standard ($49), Custom ($99), Elite ($199) plans
- **Features Grid**: 10+ powerful features showcase
- **Industries**: Targeting 6+ different professional sectors
- **Testimonials**: Social proof from satisfied users
- **Lead Capture Form**: Integrated modal for capturing leads
- **Login System**: Dashboard access for admin users

### Backend APIs
- **Authentication**: JWT-based user registration and login
- **Lead Management**: Capture, store, and retrieve leads
- **Analytics**: Track taps, views, leads, and conversion rates
- **Database**: MongoDB for persistent storage
- **Mock WhatsApp**: Simulated WhatsApp notifications

### Analytics Dashboard
- **Stats Overview**: Total taps, views, leads, conversion rate
- **Leads by Plan**: Visual breakdown of plan interest
- **Recent Leads**: Detailed list of captured leads
- **Secure Access**: JWT token-based authentication

## 🛠 Tech Stack

### Frontend
- **React** 18.2.0
- **Tailwind CSS** (Glassmorphism design)
- **Lucide React** (Icons)
- **Framer Motion** (Animations)
- **Axios** (API calls)

### Backend
- **FastAPI** 0.104.1
- **MongoDB** with PyMongo
- **JWT Authentication** (python-jose)
- **Password Hashing** (passlib with bcrypt)
- **Pydantic** (Data validation)

## 🚀 Getting Started

### Demo Credentials
**Admin Dashboard Access:**
- Email: `admin@taplyzer.com`
- Password: `admin123`

### Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8001
- **API Docs**: http://localhost:8001/docs

## 📋 API Endpoints

### Public Endpoints
- `GET /api` - API status check
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/leads` - Capture lead

### Protected Endpoints (Requires JWT)
- `GET /api/leads` - Get all leads
- `GET /api/analytics` - Get analytics data

## 🎨 Design Features

### Color Palette
- **White**: #FFFFFF
- **Sky Blue**: #2BBEF3
- **Midnight Blue**: #0A2540
- **Soft Silver**: #E5E8EB

### Typography
- **Headings**: Poppins, Space Grotesk
- **Body**: Inter

---

**Taplyzer - Smart Connections. Stronger Growth.** ⚡