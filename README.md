# She Can Foundation — Full Stack Project

## Project Structure

```
shecan-project/
├── frontend/
│   ├── index.html       ← Main website
│   └── admin.html       ← Admin panel (view all form submissions)
└── backend/
    ├── server.js        ← Express server
    ├── package.json     ← Dependencies
    ├── .env.example     ← Copy this to .env and add your MongoDB URI
    └── models/
        └── Submission.js  ← MongoDB data model
```

---

## Setup Instructions

### Step 1 — Install Node.js
Download from https://nodejs.org and install (LTS version).

### Step 2 — Set up MongoDB Atlas (free)
1. Go to https://www.mongodb.com/atlas
2. Create a free account
3. Create a free cluster (M0 Sandbox)
4. Click **Connect** → **Drivers** → copy the connection string
5. It looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/`

### Step 3 — Configure the backend
1. Open the `backend/` folder
2. Copy `.env.example` and rename the copy to `.env`
3. Paste your MongoDB connection string into `.env`:
   ```
   MONGO_URI=mongodb+srv://youruser:yourpass@cluster0.xxxxx.mongodb.net/shecan?retryWrites=true&w=majority
   PORT=3000
   ```

### Step 4 — Install dependencies
Open terminal, navigate to the `backend/` folder, and run:
```bash
cd backend
npm install
```

### Step 5 — Start the server
```bash
npm start
```
You should see:
```
✅  Connected to MongoDB
🚀  Server running at http://localhost:3000
```

### Step 6 — Open the website
- Open `frontend/index.html` in your browser
- Fill in the form and click Submit
- The data is now saved in MongoDB!

### Step 7 — View submissions (Admin Panel)
- Open `frontend/admin.html` in your browser
- You will see all form submissions in a table
- You can also delete entries from here

---

## API Endpoints

| Method | Route | What it does |
|--------|-------|--------------|
| POST | /api/submit | Save a new form submission |
| GET | /api/submissions | Get all submissions (admin) |
| DELETE | /api/submissions/:id | Delete one submission |

---

## Tech Stack
- **Frontend** — HTML, CSS, Vanilla JavaScript
- **Backend** — Node.js, Express.js
- **Database** — MongoDB Atlas (cloud, free tier)
- **ODM** — Mongoose
