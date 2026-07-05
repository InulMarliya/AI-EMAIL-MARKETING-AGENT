# AI Email Marketing Agent

A full-stack, AI-powered web application that generates personalized marketing emails based on customer and product details using Google Gemini AI, backed by a persistent MySQL archival database.

---

## 📸 Screenshots & Previews

### 1. Home Dashboard
![Home Dashboard](./screenshots/Home.png)

### 2. Campaign Generator Sandbox
![Campaign Generator](./screenshots/GenerateEmail.png)

### 3. Email History Logs
![Email History](./screenshots/History.png)

---

## 🎨 System Diagrams

### Flowchart Workflow
![Flowchart](./diagrams/Flowchart.png)

### Use Case Diagram
![Use Case](./diagrams/UseCaseDiagram.png)

### System Architecture
![System Architecture](./diagrams/SystemArchitecture.png)

### Entity-Relationship Diagram (ERD)
![ERD](./diagrams/ERDiagram.png)

---

## ⚙️ Tech Stack

- **Frontend**: React.js + Vite (Tailwind CSS, Axios, Lucide Icons)
- **Backend**: Node.js + Express.js (mysql2, dotenv, CORS)
- **AI Engine**: Google Gemini AI (using `@google/generative-ai` SDK)
- **Database**: MySQL (relational persistent storage)
- **Deployment**: Vercel (Frontend), Render (Backend)

---

## 📂 Project Structure

```text
AI-Email-Marketing-Agent/
├── client/                         # React Frontend (Vite)
│   ├── src/
│   │   ├── components/             # Navbar, EmailForm, EmailCard, HistoryTable, Loader
│   │   ├── pages/                  # Home, GenerateEmail, History
│   │   ├── services/               # api.js (Axios)
│   │   ├── App.jsx                 # Routing
│   │   ├── main.jsx
│   │   └── index.css               # Tailwind CSS Base
│   ├── package.json
│   └── vite.config.js
│
├── server/                         # Express Backend (Node)
│   ├── config/                     # db.js (MySQL Pool), gemini.js
│   ├── controllers/                # emailController.js
│   ├── models/                     # emailModel.js (MySQL queries)
│   ├── routes/                     # emailRoutes.js
│   ├── services/                   # geminiService.js, promptService.js
│   ├── middleware/                 # errorHandler.js, authMiddleware.js
│   ├── app.js                      # Application Root
│   ├── package.json
│   └── .env                        # Environment Config
│
├── database/
│   └── email_agent.sql             # SQL Script for table creation
│
├── diagrams/                       # Diagram assets
│   ├── Flowchart.png
│   ├── UseCaseDiagram.png
│   ├── SystemArchitecture.png
│   └── ERDiagram.png
│
├── screenshots/                    # Mockups and application captures
│   ├── Home.png
│   ├── GenerateEmail.png
│   ├── History.png
│   └── Deployment.png
│
├── README.md
├── .gitignore
└── LICENSE
```

---

## 🏁 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MySQL Server](https://www.mysql.com/) installed and running locally or hosted

### 1. Database Setup
Execute the SQL script to create the database and table:
```bash
mysql -u root -p < database/email_agent.sql
```
This initializes the `email_agent` database and creates the `emails` table with the following schema:
- `id` (INT, Primary Key, Auto Increment)
- `customer_name` (VARCHAR)
- `company_name` (VARCHAR)
- `product_name` (VARCHAR)
- `product_description` (TEXT)
- `offer_details` (TEXT)
- `tone` (VARCHAR)
- `email_length` (VARCHAR)
- `generated_email` (TEXT - JSON String)
- `created_at` (TIMESTAMP)

### 2. Backend Config
Navigate to the `server/` directory and create/configure `.env`:
```env
PORT=5001
GEMINI_API_KEY=your_gemini_api_key_here
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=email_agent
DB_PORT=3306
```
*(Note: If no `GEMINI_API_KEY` is provided, the server runs in a graceful mock simulator mode to allow local testing).*

### 3. Run the Application
From the project root `AI-Email-Marketing-Agent/` folder, run npm install and startup script:
```bash
# Install root, server and client dependencies concurrently
npm install

# Run the dev servers concurrently
npm run dev
```

The services will startup at:
- **Client**: [http://127.0.0.1:3000](http://127.0.0.1:3000)
- **Server API**: [http://localhost:5001](http://localhost:5001)

---

## 📡 API Documentation

### 1. Generate AI Email
- **Endpoint**: `POST /api/email/generate`
- **Request Body**:
  ```json
  {
    "customerName": "Jane Smith",
    "companyName": "FitLife Corp",
    "productName": "ActiveWatch v2",
    "productDescription": "Sleek water-resistant wearable featuring real-time heart monitoring, steps tracking, and blood pressure analysis.",
    "offerDetails": "30% off for early adopters",
    "tone": "Casual",
    "emailLength": "Medium"
  }
  ```
- **Response** (`201 Created`):
  ```json
  {
    "id": 1,
    "customer_name": "Jane Smith",
    "company_name": "FitLife Corp",
    "product_name": "ActiveWatch v2",
    "product_description": "Sleek water-resistant wearable...",
    "offer_details": "30% off for early adopters",
    "tone": "Casual",
    "email_length": "Medium",
    "generated_email": "{\"subject\":\"Upgrade Your Wellness with ActiveWatch v2!\",\"greeting\":\"Hey Jane,\",\"body\":\"Meet the new ActiveWatch v2. Tracks your heart rate and sleep patterns seamlessly...\",\"cta\":\"Grab your 30% discount here!\"}",
    "created_at": "2026-07-05T04:22:26Z"
  }
  ```

### 2. Fetch Email History
- **Endpoint**: `GET /api/email/history`
- **Response** (`200 OK`):
  ```json
  [
    {
      "id": 1,
      "customer_name": "Jane Smith",
      "company_name": "FitLife Corp",
      "product_name": "ActiveWatch v2",
      "product_description": "...",
      "offer_details": "30% off for early adopters",
      "tone": "Casual",
      "email_length": "Medium",
      "generated_email": "{\"subject\":\"...\",\"greeting\":\"...\",\"body\":\"...\",\"cta\":\"...\"}",
      "created_at": "2026-07-05T04:22:26Z"
    }
  ]
  ```

### 3. Update Email Edits
- **Endpoint**: `PUT /api/email/:id`
- **Request Body**:
  ```json
  {
    "customer_name": "Jane Smith",
    "company_name": "FitLife Corp",
    "product_name": "ActiveWatch v2",
    "product_description": "...",
    "offer_details": "30% off for early adopters",
    "tone": "Casual",
    "email_length": "Medium",
    "generated_email": {
      "subject": "Updated Subject Line!",
      "greeting": "Hey Jane,",
      "body": "This is an edited body content...",
      "cta": "Click now!"
    }
  }
  ```
- **Response** (`200 OK`):
  ```json
  {
    "message": "Email saved and updated successfully."
  }
  ```

### 4. Delete Email
- **Endpoint**: `DELETE /api/email/:id`
- **Response** (`200 OK`):
  ```json
  {
    "message": "Email deleted successfully."
  }
  ```

---

## 🚀 Cloud Deployment

### Backend on Render
1. Create a Web Service on Render.
2. Connect your MySQL database (e.g. Aiven MySQL or PlanetScale instance) and supply configuration env variables:
   - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT`.
3. Set the Environment Variables `GEMINI_API_KEY` and `PORT`.
4. Configure Build Command: `npm install` (under `server/`) and Start Command: `node app.js`.

### Frontend on Vercel
1. Set up a Vercel project connected to the client folder.
2. In `vite.config.js`, configure proxy fallback or setup Vercel API routing rewriting rules `/api/:path*` mapping to your Render URL.
3. Deploy!
