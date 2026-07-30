# Local LLM Gateway

A web application designed to manage, control, and interact with locally hosted LLMs (Large Language Models) via an intuitive user interface.

---

## 🚀 Features

- **Frontend:** Lightweight and fast UI built with React and Vite.
- **Backend:** Express-based API gateway running on Node.js.
- **Ollama Integration:** Seamlessly connects to local Ollama instances.
- **Multi-Device Support:** Accessible across your local network (LAN).

---

## 🛠 Prerequisites

Ensure you have the following installed on your machine:

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Ollama**: Required to serve local LLM models

---

## 🦙 Installing Ollama & Downloading Models

1. **Install Ollama**
   Download and install Ollama from the official website:
   👉 [https://ollama.com/download](https://ollama.com/download)

2. **Pull a Model**
   Open your terminal and pull gemma2:
   ```bash
   ollama run gemma2
   ```
   *(Note: Keep Ollama running in the background so the backend can communicate with its API.)*

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/shtkns/local-llm-gateway.git
cd local-llm-gateway
```

### 2. Install Dependencies

Install the required packages for both the frontend and backend applications.

```bash
# Install Frontend Dependencies
cd frontend
npm install

# Install Backend Dependencies
cd ../backend
npm install
```

### 3. Environment Variables (`.env`)

Create a `.env` file in the `frontend/` directory (or copy from `.env.example` if available) and configure your server ports and host addresses.

```env
VITE_FRONTEND_PORT=5173
VITE_BACKEND_PORT=3001
VITE_API_BASE_URL=http://localhost:3001
```

---

## 🏃‍♂️ Running the Application

Start both the frontend and backend development servers in separate terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Once both servers are running, open your browser and navigate to:
`http://localhost:5173` *(or your configured local IP address)*.

---

## 🔮 Upcoming Features / Roadmap

Here are some features planned for future releases:

- [ ] **Chat History Persistence:** Save and manage chat logs locally for seamless conversation retrieval.
- [ ] **Model Selection:** Dynamic UI control to switch between different installed Ollama models on the fly.
- [ ] **Account & Thread Management:** Support for renaming user accounts and individual chat threads.

---

## 📁 Project Structure

```text
local-llm-gateway/
├── frontend/      # React + Vite application (UI)
├── backend/       # Node.js + Express API Gateway
│   └── data/      # Local JSON data storage (Git ignored)
├── shared/        # Shared constants and TypeScript definitions
└── README.md
```
