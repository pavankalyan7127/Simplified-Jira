# 🟦 Simplified Jira

A lightweight, beginner-friendly Scrum project management web application — built as a simplified alternative to Jira. Designed for students, small teams, and organizations starting their Agile journey, it retains the discipline of Scrum while replacing complex jargon with plain, intuitive language.

---

## 💡 Why Simplified Jira?

Jira is powerful, but its steep learning curve, overwhelming menus, and enterprise-scale complexity make it hard for small teams and beginners to adopt. Simplified Jira strips away the noise:

- No confusing Scrum jargon — plain English terms throughout
- No complex setup — create a project in 3 steps
- No free-user cap bottleneck
- No unnecessary framework clutter — focused purely on **Scrum**
- AI assistance built in for task suggestions and implementation guidance

---

## ✨ Features

- **3-Step Project Creation** — Choose project type, fill details, add team members and roles
- **Role-Based Access Control** — Project Leader, Administrator (Scrum Master), and Team Member roles with distinct permissions
- **Invitation System** — Team members receive invites and can accept or decline — never added without consent
- **Project To-Do List (Backlog)** — Create, prioritize, and filter tasks by High / Medium / Low priority
- **Work Cycle Management (Sprint)** — Start a work cycle with selected tasks; track progress via To Do → In Progress → Done Kanban board
- **AI Task Suggestions** — Project Leaders can get AI-generated task ideas based on the project description (via GPT-4 Mini from OpenRouter)
- **AI Implementation Help** — Assigned team members can get AI recommendations on how to complete their specific tasks
- **Dynamic Dashboard** — Real-time overview of project details, team members, current work cycle, completion stats, and completed tasks
- **Notes & Updates on Tasks** — Each task supports notes and progress tracking, editable only by the assigned member
- **Forced Cycle End** — Project Leader can end a work cycle early; incomplete tasks return to the backlog automatically

---

## 🔄 Terminology Mapping

Our tool uses simple, everyday language instead of Scrum jargon:

| Scrum / Jira Term   | Simplified Jira Term          |
|---------------------|-------------------------------|
| Product Backlog      | To-Do List                    |
| Sprint               | Work Cycle                    |
| Issue / Story        | Task / Work Item              |
| Epic                 | Big Goal / Project Section    |
| Scrum Board          | Task Board / Progress Board   |
| Sprint Retrospective | Review & Improve              |
| Sprint Review        | Check Progress                |
| Scrum Master         | Administrator / Coordinator   |
| Product Owner        | Project Leader                |

---

## 🛠️ Tech Stack

| Layer    | Technology                              |
|----------|-----------------------------------------|
| Frontend | Vite + React, Tailwind CSS              |
| Backend  | Node.js, Express.js                     |
| Database | MongoDB Atlas                           |
| AI Layer | GPT-4 Mini via OpenRouter               |

---

## 📁 Project Structure

```
Simplified-Jira/
├── frontend/              # Vite + React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Dashboard, To-Do List, Work Cycle, etc.
│   │   └── ...
│   └── package.json
├── backend/               # Express.js API server
│   ├── routes/            # API route handlers
│   ├── models/            # MongoDB schemas
│   └── ...
└── README.md
```

---

## 🗄️ MongoDB Collections

The app uses the following MongoDB collections in the `SimplifiedJira` database:

| Collection       | Purpose                                      |
|------------------|----------------------------------------------|
| `users`          | Stores user accounts and project memberships |
| `projects`       | Stores project details, roles, and metadata  |
| `todolists`      | Stores all backlog tasks per project         |
| `workflows`      | Tracks tasks in the active work cycle        |
| `completedtasks` | Stores tasks marked as done                  |
| `notesondupdates`| Stores notes and updates per task            |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher
- npm v8 or higher
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account with a cluster set up
- An [OpenRouter](https://openrouter.ai/) API key for AI features

### 1. Clone the Repository

```bash
git clone https://github.com/pavankalyan7127/Simplified-Jira.git
cd Simplified-Jira
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend/` directory:

```env
MONGO_URI=your_mongodb_atlas_connection_string
OPENROUTER_API_KEY=your_openrouter_api_key
PORT=5000
```

### 3. Start the Backend

```bash
cd backend
npm install
npm start
```

The server will run at `http://localhost:5000`.

### 4. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The app will open at `http://localhost:5173`.

---

## 🖥️ Application Walkthrough

### Authentication
Users sign up with their name, username, organization, and email. Login is username/password based.

### Home Page
After logging in, users see their projects and any pending role invitations from other project leaders.

### Creating a Project (3 Steps)
1. **Project Type** — Team-Managed or Company-Managed
2. **Project Details** — Name, description, category, start date
3. **Team & Roles** — Add at least one team member; optionally assign an Administrator

### To-Do List (Backlog)
Project Leaders can add tasks with name, description, keywords, priority, due date, assignee, and progress. AI suggestions are available to auto-generate task ideas based on the project.

### Work Cycle (Sprint)
Select tasks from the backlog and start a work cycle. The Kanban board shows tasks under **To Do**, **In Progress**, and **Done**. Each task is editable only by its assignee.

### Dashboard
Live project overview including task counts, completion percentage, current work cycle status, and completed task details.

---

## 👥 Role Permissions

| Action                        | Project Leader | Administrator | Team Member |
|-------------------------------|:--------------:|:-------------:|:-----------:|
| Create tasks                  | ✅             | ✅            | ❌          |
| Start / End work cycle        | ✅             | ❌            | ❌          |
| Get AI task suggestions       | ✅             | ❌            | ❌          |
| Update assigned task progress | ✅             | ✅            | ✅ (own)    |
| View dashboard & backlog      | ✅             | ✅            | ✅          |
| Get AI help on assigned task  | ✅             | ✅            | ✅          |

---

## 🤖 AI Integration

Simplified Jira uses **GPT-4 Mini via OpenRouter** for two features:

- **Task Suggestions** — Available to Project Leaders on the To-Do List page; generates a list of relevant tasks based on the project name and description
- **Implementation Recommendations** — Available to any assigned team member on a task; provides step-by-step guidance on completing their specific task

---

## 🤝 Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Authors

**Pavan Kalyan K** — [@pavankalyan7127](https://github.com/pavankalyan7127)


---

> ⭐ If this project helped you, give it a star on GitHub!
