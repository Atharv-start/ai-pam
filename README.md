# 🤖 AI-PAM
### AI Powered Personal Assistant Manager

🔗 **Live Demo:**
Add your deployment link here  
Example: https://ai-pam.vercel.app

---

## 🚩 Problem

Many students and professionals struggle with:

- Managing daily tasks efficiently
- Prioritizing important work
- Keeping track of deadlines
- Switching between multiple productivity tools
- Lack of intelligent assistance in task managers

---

## 💡 Solution

AI-PAM is an AI-powered personal assistant web application that helps users:

- Manage daily tasks in one place
- Prioritize work efficiently
- Stay productive with a clean dashboard
- Interact with an AI assistant for task guidance
- Get intelligent suggestions for productivity

---

## ✨ Key Features

### 🗂 Task Management
- Add, update, and delete tasks
- Mark tasks as completed
- Priority-based task handling
- Persistent task storage

### 🤖 AI Assistant Chat
- Conversational AI interface
- Ask questions about productivity
- Get task organization suggestions
- Context-aware responses (planned)

### 🧭 Productivity Dashboard
- Clean and modern dashboard layout
- Task panel and AI panel side by side
- Minimal, distraction-free design

### 🔄 Full Stack Architecture
- RESTful API backend
- Database-driven task storage
- Frontend–backend integration

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS v3
- Axios

### Backend
- Node.js
- Express.js

### Database
- SQLite (development)
- MongoDB (production-ready)

### AI
- OpenAI API (planned integration)

---

## 📁 Project Structure

ai-pam/
│
├── client/ # React frontend
│ └── src/
│ ├── components/
│ │ ├── layout/
│ │ ├── tasks/
│ │ ├── ai/
│ │ └── ui/
│ ├── pages/
│ │ └── Dashboard.jsx
│ ├── services/
│ ├── App.jsx
│ └── main.jsx
│
├── server/ # Node.js backend
│ ├── controllers/
│ ├── routes/
│ ├── database/
│ └── server.js
│
└── README.md


---

## ⚙️ Installation & Setup

### 1. Clone the repository
git clone https://github.com/Atharv-start/ai-pam.git
cd ai-pam


### 2. Install backend dependencies
cd server
npm install


### 3. Install frontend dependencies
Open a new terminal:
cd client
npm install


### 4. Run the backend server
Inside `server/`:
npm run dev


### 5. Run the frontend
Inside `client/`:
npm run dev

Open in browser:
http://localhost:5173/


---

## 🚀 Build for Production

Frontend:
cd client
npm run build


---

## 🌐 Deployment

Frontend: Vercel or Netlify  
Backend: Render or Railway  

Live URL:  
Add deployment link here

---

## 🔮 Future Improvements

- Real AI chat integration using OpenAI
- User authentication (login/signup)
- Task reminders and notifications
- AI-based task prioritization
- Calendar integration
- Mobile-responsive improvements

---

## 👨‍💻 Author

Atharv Pandab  
Project: AI-PAM

---

## 📜 License

This project is for educational and demonstration purposes.
