# 🏥 AI Hospital Receptionist System (Prototype)

> An AI-inspired virtual hospital receptionist that streamlines patient intake through an interactive chat interface, intelligently classifies patient cases, collects essential information, and generates downloadable patient intake reports.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green?logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.11-yellow?logo=python)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-38BDF8?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## 📖 Overview

The **AI Hospital Receptionist System** is a full-stack prototype developed to demonstrate how conversational AI can improve hospital reception and patient registration workflows.

Instead of relying solely on manual reception desks, patients interact with an intelligent chatbot that:

- Understands the patient's symptoms
- Classifies the patient into the appropriate hospital ward
- Collects essential patient details
- Generates a structured patient summary
- Produces a downloadable PDF intake report
- Simulates backend data submission

The project demonstrates how AI-assisted conversational systems can improve efficiency, reduce waiting time, and automate repetitive administrative tasks in healthcare environments.

---

# ✨ Features

## 🤖 AI-inspired Conversational Assistant

- Interactive chat interface
- One-question-at-a-time conversation flow
- Human-friendly responses
- Structured patient intake

---

## 🏥 Intelligent Ward Classification

Based on patient symptoms, the system automatically classifies patients into:

- 🚨 Emergency Ward
- 🧠 Mental Health Ward
- ✅ General Ward

using a rule-based conversational engine.

---

## 📝 Patient Information Collection

The chatbot gathers:

- Full Name
- Age
- Symptoms / Query

while maintaining a natural conversational flow.

---

## 📋 Live Patient Summary

As information is collected, a live summary panel updates automatically with:

- Patient Name
- Age
- Symptoms
- Assigned Ward
- Submission Status

---

## ⚠️ Severity Recommendation

After classification, the system provides contextual guidance such as:

- Immediate medical attention recommended
- Mental health support suggested
- Standard consultation recommended

---

## 📄 PDF Report Generation

After successful submission, users can download a professionally formatted PDF containing:

- Patient Details
- Assigned Ward
- Symptoms
- Timestamp

---

## 🔌 Backend Integration

The frontend communicates with a FastAPI backend through REST APIs.

The backend:

- Receives patient information
- Validates payloads
- Simulates hospital record submission
- Returns confirmation responses

---

# 🛠️ Tech Stack

## Frontend

- React (Vite)
- Tailwind CSS
- JavaScript

## Backend

- Python
- FastAPI
- Uvicorn

## Additional Libraries

- jsPDF
- Fetch API

---

# 🧠 Project Workflow

```
Patient
    │
    ▼
Chat Interface
    │
    ▼
Conversation Engine
    │
    ▼
Ward Classification
    │
    ▼
Patient Information Collection
    │
    ▼
Live Summary Panel
    │
    ▼
FastAPI Backend
    │
    ▼
PDF Report Generation
```

---

# 📂 Project Structure

```
AI-Hospital-Receptionist/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── flow/
│   │   ├── assets/
│   │   └── App.jsx
│   │
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── ...
│
└── README.md
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/AI-Hospital-Receptionist.git

cd AI-Hospital-Receptionist
```

---

# ▶️ Run Backend

```bash
cd backend

python -m venv .venv

# Windows
.venv\Scripts\activate

# Linux/macOS
source .venv/bin/activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend runs at:

```
http://localhost:8000
```

API Documentation:

```
http://localhost:8000/docs
```

---

# ▶️ Run Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# 💬 Example Conversation

**Assistant**

> Hello, I'm the hospital reception assistant. Please describe your symptoms or what brings you in today.

**Patient**

> I've been experiencing severe chest pain for the last 30 minutes along with shortness of breath.

↓

**System**

- Emergency Ward Assigned
- Immediate medical attention recommended

↓

Collects:

- Name
- Age

↓

Generates Patient Summary

↓

Creates PDF Report

---

# 🌟 Future Improvements

- LLM-powered medical triage
- LangGraph workflow orchestration
- Supabase database integration
- Secure authentication
- Appointment scheduling
- Doctor availability
- Medical history tracking
- Voice interaction
- Multilingual support
- Hospital analytics dashboard

---

# 🎯 Learning Outcomes

This project helped strengthen practical skills in:

- React Development
- FastAPI
- REST API Integration
- State Management
- Conversational UI Design
- Healthcare Workflow Automation
- Full Stack Application Development
- AI-assisted Rapid Prototyping

---
# 📖 About This Project

This project was developed as part of the **IBM SkillsBuild Virtual Internship Program** in collaboration with **CSRBOX**.

The objective of the internship was to apply the concepts learned during the program by building a practical, real-world prototype. Rather than creating a production-ready hospital management system, this project serves as an initial implementation demonstrating how conversational AI can simplify the patient intake process.

The application showcases a modern web-based hospital receptionist that interacts with patients, classifies cases into appropriate wards, collects essential patient information, and generates a downloadable patient intake report.

This project represents the beginning of exploring AI-assisted healthcare applications and provides a strong foundation for future enhancements such as LLM-based triage, LangGraph workflows, database integration, authentication, appointment scheduling, and multilingual support.

---

# 🤝 Acknowledgements

This project was developed as part of the **IBM SkillsBuild Virtual Internship Program** conducted in collaboration with **CSRBOX**.

Special thanks to IBM SkillsBuild and CSRBOX for providing the learning resources, mentorship, and opportunity to build a practical project based on the technologies covered during the internship.

This project was developed collaboratively by:

- **Aman Raj** – Frontend development, backend integration, application logic, UI/UX improvements, testing, documentation, and project refinement.
- **Pari Gupta** – Lean Canvas preparation, concept note, presentation development, documentation support, and overall project collaboration.

The project reflects our learning journey throughout the internship and serves as the foundation for more advanced AI-powered healthcare solutions in the future.

---

# 📜 License

This project is intended for educational and demonstration purposes.

MIT License.

---


# 👨‍💻 Contributors

### Aman Raj
B.Tech CSE (AI & ML)  
Vivekananda Global University, Jaipur

GitHub: https://github.com/Amanraaz16

LinkedIn: https://www.linkedin.com/in/aman-raj-10102006q

---

### Pari Gupta

Project Collaborator

Contributions:
- Lean Canvas
- Concept Note
- Project Presentation
- Documentation Support

GitHub: https://github.com/Parigupta12

LinkedIn: https://www.linkedin.com/in/pari-gupta-30494b366

  ---

## ⭐ If you found this project interesting, consider giving it a star!
