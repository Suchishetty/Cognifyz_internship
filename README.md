# Cognifyz Internship – Tasks 1 to 5

This repository contains all internship tasks (1–5) completed for Cognifyz Tech.  
It demonstrates frontend design, backend development, validation, CRUD operations, and polished UI/UX.

---

## 🚀 Tasks Overview

### Task 1 – Basic Webpage
- Simple HTML/CSS landing page.
- Introduced structure, headings, and styling.

### Task 2 – Styling & Layout
- Enhanced with CSS (colors, fonts, layout).
- Added responsiveness for mobile view.

### Task 3 – Dynamic Elements
- Integrated JavaScript for interactivity.
- Examples: button clicks, DOM updates.

### Task 4 – Complex Form Validation
- Full form with name, email, phone, password, confirm password.
- Validation rules:
  - Name ≥ 3 characters
  - Valid email format
  - Phone = 10 digits
  - Password strength meter (weak/medium/strong)
  - Confirm password check

### Task 5 – CRUD Operations
- Items page with add, update, delete functionality.
- Backend API using Express.
- Frontend interactivity with JS + styled list.

---

## 📂 Project Structure
task1/
│
├── index.js              # Express server
├── package.json          # Dependencies
│
├── public/
│   ├── style.css         # Styling
│   └── script.js         # Frontend logic
│
└── views/
├── welcome.ejs       # Task 1–2 landing page
├── index.ejs         # Task 4 form
├── result.ejs        # Task 4 result
└── items.ejs         # Task 5 items

---

## ⚙️ Setup Instructions

1. Clone or download this repository.  
2. Install dependencies:
   ```bash
3. Run the server
  npm install
  node index.js
4. Open in browser
   http://localhost:3000/

🖥️ Usage Flow
Welcome Page (Task 1–2) → Basic layout + styling.

Form Page (Task 4) → Fill details and submit.

Result Page (Task 4) → View submission summary.

Items Page (Task 5) → Manage items (add/update/delete).
