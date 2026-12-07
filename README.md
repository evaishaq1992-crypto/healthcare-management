# 🏥 Smart Healthcare Management System (SHMS)

A modern healthcare management platform with AI-powered assistance, built with React, Node.js, and deployed on Microsoft Azure.

## 🌐 Live Demo

👉 [https://healthcare207--rumfk7c.calmstone-824dfa72.westus2.azurecontainerapps.io](https://healthcare207--rumfk7c.calmstone-824dfa72.westus2.azurecontainerapps.io)

## 🛠️ Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (Build tool)
- Tailwind CSS
- Nginx (Production server)

### Backend
- Node.js + Express
- TypeScript
- Prisma ORM
- OpenRouter AI API

### Deployment
- Docker + Docker Compose
- Microsoft Azure Container Apps
- Azure Container Registry (ACR)

## ✨ Features

- 🔐 **Authentication** — Admin, Doctor, Patient roles
- 🤖 **AI Health Assistant** — Powered by OpenRouter
- 📊 **Real-time Dashboard** — Patient & appointment stats
- 📅 **Appointment Scheduling** — Doctor-patient booking
- 👥 **User Management** — Role-based access control

## 🚀 Local Setup (Docker)

```bash
# Clone the repository
git clone https://github.com/evaishaq1992-crypto/healthcare-management.git
cd healthcare-management

# Create .env file in backend folder
echo "OPENROUTER_KEY=your_key_here" > backend/.env
echo "PORT=5000" >> backend/.env

# Build and run
docker-compose up --build