# Vendor & Service Contract Management System (VSCMS)

An enterprise-oriented web application designed to help organizations manage vendors, Annual Maintenance Contracts (AMC), and service requests efficiently.

##  Core Features
* **Role-Based Access Control (RBAC):** Dedicated dashboards and permissions for Admin, Staff, and Vendors.
* **Contract Management:** Automated status tracking (Active, Expiring Soon, Expired) based on end dates.
* **Service Helpdesk:** Ticket workflow (Open → Assigned → In Progress → Completed) to manage maintenance issues.
* **Analytics Dashboard:** Visual representation of vendor statistics and contract health using Recharts.
* **Secure Authentication:** JWT-based stateless authentication for all users.

##  Tech Stack
* **Backend:** Django, Django REST Framework (DRF), Simple JWT.
* **Frontend:** React.js, Tailwind CSS, Axios, Recharts.
* **Database:** SQLite (Development) / MySQL (Production).
##  System Architecture
The system follows a decoupled client–server architecture using RESTful APIs.



##  Installation & Setup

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
* `POST /api/auth/login/` - User authentication
* `GET /api/vendors/` - List all vendors
* `GET /api/contracts/` - Manage service contracts 
* `POST /api/service-requests/` - Raise maintenance tickets 
* `GET /api/dashboard/metrics/` - Fetch analytics data 
