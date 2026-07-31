# OmniMind AI - Intelligent College & Career Copilot 🚀

**OmniMind AI** is a comprehensive, full-stack MERN web application built as a final college project. It serves as an all-in-one AI Productivity, Learning, and Career companion designed to help students study smarter and prepare for technical interviews.

## ✨ Key Features

1. **🎓 AI Smart Study Studio**: Input any topic and instantly generate interactive flashcards, multiple-choice quizzes, and comprehensive study notes.
2. **💻 AI Code & Bug Fix Assistant**: Paste your JavaScript, Python, or Java code to receive line-by-line analysis, Big-O complexity estimations, bug detection, and refactoring suggestions.
3. **🎙️ AI Mock Interview Coach**: Practice technical and behavioral interviews with an interactive, real-time AI coach that provides dynamic questions, scoring (1-10), and detailed feedback.
4. **⚡ Robust Offline Fallback AI**: To ensure seamless college presentations, the application features an intelligent heuristic fallback engine that guarantees responses even without internet or live API access.
5. **✨ Premium UI/UX**: Built with React, Vite, and Tailwind CSS, featuring a modern dark mode Glassmorphism design system, smooth 3D flip card micro-animations, and responsive layout.

## 🛠️ Technology Stack

- **Frontend**: React.js, Vite, Tailwind CSS (v3), Lucide React (Icons).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB & Mongoose.
- **AI Integration**: Google Gemini AI (`@google/generative-ai` SDK).
- **Process Management**: Concurrently (Runs both client and server simultaneously).

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed (v16+)
- [MongoDB](https://www.mongodb.com/) installed and running locally, or a MongoDB Atlas URI.
- (Optional) A Google Gemini API Key.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ankit739/OmniMind-AI-An-Intelligent-College-Career-Copilot.git
   cd OmniMind-AI-An-Intelligent-College-Career-Copilot
   ```

2. **Install Root Dependencies:**
   ```bash
   npm install
   ```

3. **Install Client & Server Dependencies:**
   ```bash
   cd client && npm install
   cd ../server && npm install
   ```

4. **Environment Configuration:**
   - The `.env` file is located in the `server` directory.
   - Set `MONGO_URI` to your MongoDB instance.
   - Set `GEMINI_API_KEY` to your valid API key (Optional: app will fall back to simulated AI if missing or invalid).

### Running the App

Start both the frontend and backend servers concurrently with a single command from the root directory:

```bash
npm start
```

- **Frontend Application**: [http://localhost:5173](http://localhost:5173)
- **Backend API Server**: [http://localhost:5000](http://localhost:5000)

---
*Built with ❤️ for a college submission.*
