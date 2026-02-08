# Vendor & Service Contract Management System (VSCMS)

[cite_start]An enterprise-oriented web application designed to help organizations manage vendors, Annual Maintenance Contracts (AMC), and service requests efficiently[cite: 355].

## 🧩 Core Features
* [cite_start]**Role-Based Access Control (RBAC):** Dedicated dashboards and permissions for Admin, Staff, and Vendors[cite: 3, 356].
* [cite_start]**Contract Management:** Automated status tracking (Active, Expiring Soon, Expired) based on end dates[cite: 12, 172].
* [cite_start]**Service Helpdesk:** Ticket workflow (Open → Assigned → In Progress → Completed) to manage maintenance issues[cite: 21, 292].
* [cite_start]**Analytics Dashboard:** Visual representation of vendor statistics and contract health using Recharts[cite: 34, 358].
* [cite_start]**Secure Authentication:** JWT-based stateless authentication for all users[cite: 145, 358].

## 🛠 Tech Stack
* [cite_start]**Backend:** Django, Django REST Framework (DRF), Simple JWT[cite: 41, 378].
* [cite_start]**Frontend:** React.js, Tailwind CSS, Axios, Recharts[cite: 46, 384].
* [cite_start]**Database:** SQLite (Development) / MySQL (Production)[cite: 45, 383].

## 📐 System Architecture
[cite_start]The system follows a decoupled client–server architecture using RESTful APIs[cite: 358].



## 🚀 Installation & Setup

### Backend Setup
1. Navigate to the backend folder: `cd backend`
2. Create a virtual environment: `python -m venv venv`
3. Activate venv: `source venv/bin/activate` (Linux/Mac) or `venv\Scripts\activate` (Windows)
4. Install dependencies: `pip install -r requirements.txt`
5. Run migrations: `python manage.py migrate`
6. Start server: `python manage.py runserver`

### Frontend Setup
1. Navigate to the frontend folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start React app: `npm run dev`

## 📡 API Endpoints
* [cite_start]`POST /api/auth/login/` - User authentication [cite: 191, 488]
* [cite_start]`GET /api/vendors/` - List all vendors [cite: 191, 489]
* [cite_start]`GET /api/contracts/` - Manage service contracts [cite: 57, 491]
* [cite_start]`POST /api/service-requests/` - Raise maintenance tickets [cite: 191, 493]
* [cite_start]`GET /api/dashboard/metrics/` - Fetch analytics data [cite: 60, 495]