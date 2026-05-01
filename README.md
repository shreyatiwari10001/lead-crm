# 📋 Lead CRM — Mini Lead Management System

Full stack web application built with **React + Node.js + PostgreSQL**.

---

## 🚀 Features

### Core
- ✅ Add leads with Name, Phone, Source (Call / WhatsApp / Field)
- ✅ View all leads in a clean list
- ✅ Update lead status: Interested / Not Interested / Converted
- ✅ Delete leads (with confirmation)
- ✅ Form validation (frontend + backend)

### Bonus
- ✅ Search leads by name or phone
- ✅ Filter by status and source
- ✅ Stats dashboard (total, converted, by source)

---

## 🏗️ Project Structure

```
lead-crm/
├── backend/
│   ├── routes/
│   │   └── leads.js       # All lead API routes
│   ├── db.js              # PostgreSQL connection + schema init
│   ├── server.js          # Express app entry point
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── AddLeadForm.jsx
    │   │   ├── LeadList.jsx
    │   │   └── StatsBar.jsx
    │   ├── api.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js 18+
- PostgreSQL 14+

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd lead-crm
```

### 2. Setup the Database
```sql
-- In psql or pgAdmin:
CREATE DATABASE lead_crm;
```
> The table is created automatically when the backend starts.

### 3. Configure Backend
```bash
cd backend
cp .env.example .env
# Edit .env with your PostgreSQL credentials
npm install
npm run dev
```

### 4. Start Frontend
```bash
cd frontend
npm install
npm start
```

The app will open at **http://localhost:3000**  
The API runs at **http://localhost:5000**

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/leads` | Get all leads (supports `?search=`, `?status=`, `?source=`) |
| `GET` | `/api/leads/stats` | Get dashboard stats |
| `POST` | `/api/leads` | Add a new lead |
| `PATCH` | `/api/leads/:id/status` | Update lead status |
| `DELETE` | `/api/leads/:id` | Delete a lead |

### Example: Add Lead
```json
POST /api/leads
{
  "name": "Rahul Sharma",
  "phone": "+91 98765 43210",
  "source": "WhatsApp",
  "notes": "Interested in 2BHK"
}
```

---

## 🗃️ Database Schema

```sql
CREATE TABLE leads (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  phone      VARCHAR(20)  NOT NULL,
  source     VARCHAR(20)  NOT NULL CHECK (source IN ('Call','WhatsApp','Field')),
  status     VARCHAR(20)  NOT NULL DEFAULT 'Interested'
               CHECK (status IN ('Interested','Not Interested','Converted')),
  notes      TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Axios |
| Backend | Node.js, Express 4 |
| Database | PostgreSQL + `pg` driver |
| Styling | Custom CSS (Syne + DM Sans) |
