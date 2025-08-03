# IdeaInovo – DRDO Innovation Portal

This is a simple full-stack web application built as part of a project under DRDO mentorship. The aim of the platform is to allow individuals, startups, and MSMEs to submit their innovative ideas for defense-related solutions. Admins can manage and view the submissions.

## 🔧 Features

- User and Admin signup/login
- Role selection during registration
- Idea submission form
- Feedback form
- Light/Dark mode switch
- Responsive design

## 💻 Tech Stack Used

- **Frontend:** React.js, Tailwind CSS
- **Backend:** Node.js with Express
- **Database:** SQLite (used for simplicity and local setup)
- **Icons:** Lucide React
- **Routing:** React Router DOM


## 🚀 How to Run the Project

### Step 1: Clone the repository or extract the folder

### Step 2: Run Frontend

```bash
cd frontend
npm install
npm run dev
This will start the frontend on http://localhost:5173.

Step 3: Run Backend
bash
Copy
Edit
cd backend
npm install
node server.js
This will start the backend server on http://localhost:3000.

Step 4: Database
SQLite was used for database handling. The DB file is already included and set up to work locally. No external setup is required.

📌 Notes
The project was made using reference from tutorials and personal learning.

Database is local, so login/signup works as a demo.

Can be extended in the future with validations and admin dashboard functionality.

