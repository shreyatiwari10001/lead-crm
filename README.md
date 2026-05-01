# Lead CRM — Lead Management System

A full stack web application built with React, Node.js, and PostgreSQL.

---

## Overview

A mini CRM to manage sales leads. Supports adding leads, tracking their status, filtering by source, and viewing a summary dashboard.

---

## Features

**Core**
- Add leads with Name, Phone, and Source (Call / WhatsApp / Field)
- View all leads in a list
- Update lead status: Interested / Not Interested / Converted
- Delete leads with confirmation
- Form validation on both frontend and backend

**Bonus**
- Search leads by name or phone
- Filter by status and source
- Stats dashboard showing totals by status and source

---

## Project Structure

```
lead-crm/
├── backend/
│   ├── routes/
│   │   └── leads.js       # All lead API routes
│   ├── db.js              # PostgreSQL connection and schema init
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

## Setup Instructions

### Prerequisites
- Node.js 18+
- PostgreSQL 14+

### 1. Clone the repository
```bash
git clone https://github.com/shreyatiwari10001/lead-crm.git
cd lead-crm
```

### 2. Set up the database
```bash
psql postgres -c "CREATE DATABASE lead_crm;"
```
The leads table is created automatically when the backend starts.

### 3. Configure and run the backend
```bash
cd backend
cp .env.example .env
```

Edit `.env` with your PostgreSQL credentials:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=lead_crm
DB_USER=your_username
DB_PASSWORD=your_password
PORT=5001
```

Then start the server:
```bash
npm install
npm run dev
```

### 4. Start the frontend
```bash
cd frontend
npm install
npm start
```

The app will open at **http://localhost:3000**  
The API runs at **http://localhost:5001**

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leads` | Get all leads. Supports `?search=`, `?status=`, `?source=` |
| GET | `/api/leads/stats` | Get dashboard stats |
| POST | `/api/leads` | Add a new lead |
| PATCH | `/api/leads/:id/status` | Update lead status |
| DELETE | `/api/leads/:id` | Delete a lead |

### Example: Add Lead
```json
POST /api/leads
{
  "name": "Rahul Sharma",
  "phone": "9876543210",
  "source": "WhatsApp",
  "notes": "Interested in 2BHK"
}
```

---

## Database Schema

```sql
CREATE TABLE leads (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  phone      VARCHAR(20)  NOT NULL,
  source     VARCHAR(20)  NOT NULL CHECK (source IN ('Call', 'WhatsApp', 'Field')),
  status     VARCHAR(20)  NOT NULL DEFAULT 'Interested'
               CHECK (status IN ('Interested', 'Not Interested', 'Converted')),
  notes      TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Axios |
| Backend | Node.js, Express 4 |
| Database | PostgreSQL with pg driver |
| Styling | Custom CSS (Syne + DM Sans fonts) |
