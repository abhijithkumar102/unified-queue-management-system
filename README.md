# Unified Digital Queue Management System (UDQMS) 🚀

[![B.Tech CS Final Year Project](https://img.shields.io/badge/Project-B.Tech%20CS%20Capstone-blue.svg)](https://github.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![React](https://img.shields.io/badge/Frontend-React.js%20%2B%20Vite-blue)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-brightgreen)](https://nodejs.org/)
[![Database](https://img.shields.io/badge/Database-MySQL-orange)](https://www.mysql.com/)

**UDQMS** is an enterprise-grade, production-ready full-stack digital queue management platform designed to eliminate physical waiting lines, calculate precise queue arrival estimates, issue digital QR & PDF token tickets, and empower operators across healthcare, banking, government RTOs, passport offices, and educational institutions.

---

## 🌟 Key Features

### 🏢 Multi-Organization Ecosystem
Supports 8 major organization types with tailored department queues:
- **Hospitals & Specialist Clinics** (Outpatient Cardiology, Diagnostic Labs, Emergency Desk)
- **Banks & Financial Institutions** (Cash Counters, Foreign Exchange, Loan Verification)
- **Passport Seva Kendras** (Fresh Passport, Renewal, Biometric Capture)
- **Government Offices & RTO** (Driving License Renewal, Vehicle Permit)
- **Universities & Colleges** (Admissions, Fee Payment, Degree Transcripts)
- **Railway Reservation Centers** (Tatkal Inquiry, Ticket Counters)
- **Municipal Offices** (Civic Services, Tax Clearance)

### 🔐 Multi-Role JWT Authentication
- **User / Citizen**: Book tokens, track real-time queue position, download PDF tickets, receive SMS/Push alerts.
- **Queue Operator**: Call Next Token, Skip Token, Recall Token, Complete Token, and trigger Emergency VIP Overrides.
- **System Administrator**: Full executive dashboard, user management, queue creation, activity logs, and throughput charts.

### 🎟️ Smart Token Generation & Live Counter
- **Instant Digital Tickets**: Dynamic QR Code generation + auto-generated downloadable PDF ticket with QR verification.
- **Live Counter Board**: Real-time progress bar, "People Ahead of You" count, auto-refreshing counter updates, and estimated turn time.
- **Emergency VIP Override**: Position #0 express token insertion for critical medical emergencies and senior citizens.

### 📊 Analytics & Reports
- **Interactive Chart.js Graphics**: Line chart (Wait time trends), Pie chart (Org distribution), Bar chart (Hourly peak load).
- **Export Capabilities**: 1-click export to CSV / Excel and formatted PDF summaries.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js (v18), Vite, Tailwind CSS, Framer Motion, Chart.js, Lucide Icons, Axios, React Router v6 |
| **Backend** | Node.js, Express.js, JWT (jsonwebtoken), bcryptjs, CORS, Dotenv |
| **Database** | MySQL 8.0+ (`schema.sql` & `seed.sql`) + Integrated Hybrid In-Memory Execution Engine |
| **Utilities** | jsPDF (PDF Ticket Generation), qrcode.react (QR Rendering) |

---

## 📁 Directory Structure

```
udqms/
├── backend/
│   ├── config/
│   │   └── db.js                 # MySQL Connection Pool & Fallback Engine
│   ├── controllers/
│   │   ├── adminController.js     # System Stats & User Management
│   │   ├── authController.js      # Login, Register, JWT, Password Reset
│   │   ├── bookingController.js   # Token Booking & Cancellation
│   │   ├── notificationController.js # Alerts & Multi-Channel Notification
│   │   ├── orgController.js       # Organizations & Department Services
│   │   ├── profileController.js   # Profile Update & Avatar Selection
│   │   ├── queueController.js     # Queue Operator Controls (Next, Skip, Recall, Emergency)
│   │   └── reportController.js    # Throughput Reports & Data Export
│   ├── middleware/
│   │   ├── auth.js                # JWT & Role Middleware
│   │   └── errorHandler.js        # Global Express Error Handler
│   ├── routes/
│   │   ├── admin.js
│   │   ├── auth.js
│   │   ├── booking.js
│   │   ├── notifications.js
│   │   ├── organization.js
│   │   ├── profile.js
│   │   ├── queue.js
│   │   └── reports.js
│   ├── .env                       # Environment Variables
│   ├── .env.example               # Template Env
│   ├── package.json
│   └── server.js                  # Main Express Entry Point
│
├── database/
│   ├── schema.sql                 # Complete MySQL Relational Database Schema
│   └── seed.sql                   # Sample Multi-Org Seed Dataset
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── api/
    │   │   └── axios.js           # Axios Client with JWT Header Interceptor
    │   ├── components/
    │   │   ├── Footer.jsx
    │   │   ├── Navbar.jsx
    │   │   └── StatCard.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx    # User State & JWT Token Handler
    │   │   └── ThemeContext.jsx   # Dark/Light Theme Switcher
    │   ├── pages/
    │   │   ├── AdminDashboard.jsx
    │   │   ├── BookTokenPage.jsx
    │   │   ├── ForgotPasswordPage.jsx
    │   │   ├── LandingPage.jsx
    │   │   ├── LiveQueuePage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── NotificationsPage.jsx
    │   │   ├── ProfilePage.jsx
    │   │   ├── QueueManagementPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── ReportsPage.jsx
    │   │   ├── ResetPasswordPage.jsx
    │   │   ├── UserDashboard.jsx
    │   │   └── VerifyEmailPage.jsx
    │   ├── utils/
    │   │   └── pdfGenerator.js    # jsPDF Token Ticket Generator
    │   ├── App.jsx                # Protected Route Navigation Matrix
    │   ├── index.css              # Glassmorphic Styles & Tailwind CSS Directives
    │   └── main.jsx               # React Root Entry Point
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    └── vite.config.js
```

---

## ⚡ Quick Start Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MySQL Server** (Optional for production, standalone memory engine included for instant testing)

---

### Step 1: Install & Run Backend Server

```bash
cd backend
npm install
npm run dev
```
> The backend server will start at `http://localhost:5000`. You can verify by visiting `http://localhost:5000/api/health`.

---

### Step 2: Install & Run Frontend Application

Open a new terminal window:

```bash
cd frontend
npm install
npm run dev
```
> The frontend application will start at `http://localhost:3000`.

---

## 🗄️ Database Setup (MySQL)

If deploying with local MySQL Server:

1. Open your MySQL client (MySQL Workbench, phpMyAdmin, or CLI).
2. Execute the schema script:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
3. Seed sample data:
   ```bash
   mysql -u root -p < database/seed.sql
   ```
4. Ensure your `backend/.env` file matches your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=udqms_db
   DB_PORT=3306
   ```

---

## 🔑 Demo Account Credentials

Use these pre-configured test credentials on the Login screen:

| Role | Email | Password | Access Capabilities |
| :--- | :--- | :--- | :--- |
| **System Admin** | `admin@udqms.org` | `password123` | Analytics, Charts, User List, System Logs |
| **Queue Operator** | `operator@udqms.org` | `password123` | Call Next, Skip, Recall, VIP Emergency Override |
| **Citizen User** | `user@udqms.org` | `password123` | Book Tokens, Live Status, Download PDF, QR |

---

## 📡 Key REST API Endpoints

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | User/Admin/Operator Login | ❌ No |
| `POST` | `/api/auth/register` | Account Registration | ❌ No |
| `GET` | `/api/organizations` | List All Partner Organizations | ❌ No |
| `POST` | `/api/bookings` | Book New Queue Token Ticket | 🔑 Yes |
| `GET` | `/api/queues/live/:queueId` | Real-time Queue Counter Data | ❌ No |
| `POST` | `/api/queues/:queueId/next` | Call Next Waiting Token | 🔑 Operator/Admin |
| `POST` | `/api/queues/emergency-override` | VIP Priority Express Token | 🔑 Operator/Admin |
| `GET` | `/api/admin/dashboard-stats` | System Performance Analytics | 🔑 Admin/Operator |
| `GET` | `/api/reports` | Throughput Data & CSV Export | 🔑 Admin/Operator |

---

