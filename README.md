# 🎓 EduReach | AI-Powered College Intelligence Platform

EduReach is a full-stack AI-powered college intelligence platform built to assist prospective students through intelligent counseling, personalized guidance, and automated voice interactions.

The platform combines secure authentication, AI-powered conversations, Retrieval-Augmented Generation (RAG), and Voice AI to provide a modern digital admission support experience.

---

## 🚀 Project Overview

EduReach helps students get instant answers to college-related queries through an AI counselor while enabling institutions to automate student engagement and support.

The platform integrates Artificial Intelligence, Voice AI, and secure authentication to deliver a seamless user experience.

---

## ✨ Key Features

### 🔐 Authentication & User Management

* Secure User Registration & Login
* JWT-based Authentication
* Protected Routes
* Persistent User Sessions
* Password Encryption using bcrypt
* User Profile Management

### 🤖 AI Counselor (RAG Chatbot)

* AI-powered college counselor assistant
* Retrieval-Augmented Generation (RAG) workflow
* Context-aware responses from a custom knowledge base
* Intelligent question-answering system
* Dynamic document retrieval using LangChain

### 📞 AI Voice Calling Integration

* VAPI outbound calling integration
* Automated counselor call invitations
* AI-assisted student support experience
* Real-time call initiation

### 👨‍🎓 Personalized User Experience

#### Guest Users

* Access landing page information
* Explore platform features
* Receive signup prompts

#### Registered Users

* Access protected content
* Chat with the AI counselor
* Request AI-powered counselor calls
* Personalized platform experience

---

## 🔒 Security Features

* JWT Authentication
* Password Hashing with bcryptjs
* Protected Backend APIs
* Secure Token Validation
* Axios Interceptors for Automatic Authorization Headers

---

## 🌐 Backend & Database

Built using Node.js and Express.js with MongoDB for data storage.

### MongoDB Stores

* User Information
* Authentication Data
* Knowledge Base Embeddings
* Chat Data

---

## 🧰 Tech Stack & Tools

### 🎨 Frontend

* React.js
* TypeScript
* Vite
* React Router DOM
* React Hot Toast

### ⚙️ Backend

* Node.js
* Express.js
* TypeScript

### 🗄️ Database

* MongoDB
* Mongoose

### 🧠 Artificial Intelligence

* Google Gemini Embeddings
* LangChain
* MongoDB Vector Store
* Text Splitters

### 📞 Voice AI

* VAPI

### 🔐 Authentication & Security

* JWT
* bcryptjs

### 🛠️ Tools & Services

* Axios
* CORS

---

## 📂 Project Structure

```text
EduReach/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
│
├── server/
│   ├── knowledge-base/
│   │   └── edureach-knowledge.txt
│   │
│   └── src/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── services/
```

---

## 📸 Project Screenshots

### 🏠 Home Page

![Home Page](client/public/Front_page.png)

### ℹ️ Information Page

![Information Page](client/public/Info_page.png)

### 🤖 AI Chat Assistant

![AI Chat Assistant](client/public/Chagt_bot.png)

### 💬 AI Chat Response

![AI Chat Response](client/public/ChgatBot_Res.png)

---

## ⚙️ Environment Variables

Create a `.env` file inside the `server` folder.

```env
MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GOOGLE_API_KEY=your_google_api_key

VAPI_API_KEY=your_vapi_api_key

VAPI_PHONE_NUMBER_ID=your_phone_number_id

VAPI_ASSISTANT_ID=your_assistant_id

CLIENT_URL=http://localhost:5173

PORT=5000
```

---

## ▶️ How to Run Locally

### Clone Repository

```bash
git clone https://github.com/surajingle07/EduReach_Agentic_ChatBot.git
```

### Install Backend Dependencies

```bash
cd server

npm install
```

### Install Frontend Dependencies

```bash
cd ../client

npm install
```

### Run Backend Server

```bash
cd server

npm run dev
```

### Run Frontend Application

```bash
cd client

npm run dev
```

Open your browser:

```text
http://localhost:5173
```

---

## 🔗 API Endpoints

### Authentication

```text
POST /api/auth/register

POST /api/auth/login

GET /api/auth/me
```

### AI Chat

```text
POST /api/chat/message
```

### AI Voice Calling

```text
POST /api/vapi/call
```

---

## 📚 Learning Outcomes

* Full Stack Application Development
* Secure Authentication & Authorization
* Retrieval-Augmented Generation (RAG)
* AI Integration with LangChain
* Google Gemini Embeddings
* Voice AI Integration
* REST API Development
* MongoDB Integration
* Scalable Project Architecture

---

## 🛠️ Troubleshooting

### Backend Not Starting

Verify:

* MONGODB_URI
* GOOGLE_API_KEY

### VAPI Call Not Working

Verify:

* VAPI_API_KEY
* VAPI_PHONE_NUMBER_ID
* VAPI_ASSISTANT_ID

### Authentication Issues

Verify:

* JWT_SECRET
* Browser localStorage token

---

## 👨‍💻 Author

**Shrikant Sul**

Built with ❤️ using MERN Stack, Gemini AI, LangChain, and VAPI.

---

## 📄 License

MIT License

⭐ If you found this project useful, don't forget to star the repository.
