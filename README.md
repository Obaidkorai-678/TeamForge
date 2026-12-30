<div align="center">

# ⚡ TeamForge

### Run your team's work in one place.
**A multi-tenant project management platform: separate workspaces, role-based access, task tracking and live analytics.**

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase_Auth-FFCA28?logo=firebase&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

[Screenshots](#-screenshots) · [Features](#-features) · [Task Tracking](#-who-did-what-and-when) · [Auth](#-how-authentication-works) · [Run Locally](#-run-it-locally)

</div>

---

## 🧭 About

Most teams juggle tasks across chats, sheets and sticky notes. **TeamForge** puts everything in one place: each team gets its own workspace with its own members, projects and tasks, and every person has a role that decides what they can see and change.

Sign in with email or Google, join a workspace through an invite link, assign tasks, set priorities and due dates, and watch progress on a live dashboard.

It is a full-stack TypeScript app: a React client, an Express REST API, MongoDB for data and Firebase for sign-in.

## 📸 Screenshots

| Dashboard | Task board |
|---|---|
| ![Dashboard](docs/screenshots/shot-dashboard.png) | ![Tasks](docs/screenshots/shot-task.png) |

| Members & roles | Mobile |
|---|---|
| ![Members](docs/screenshots/shot-member.png) | ![Mobile](docs/screenshots/shot-mobile.png) |

## ✨ Features

### 🏢 Workspaces
- Create and switch between multiple workspaces
- Each workspace is fully separate: its data is never mixed with another team's
- Invite people with a shareable link
- Owners can promote and demote members

### 📋 Projects & Tasks
- Projects with an emoji and description
- Tasks with title, description, status, priority, assignee and due date
- A unique task code on every task, for easy reference
- Search and filter by keyword, project, assignee, status, priority and due date
- Pagination, so large workspaces stay fast

### 📈 Insights
- Dashboard with total, overdue and completed tasks
- Analytics for the whole workspace and for each project

### 🔐 Security
- Email and Google sign-in through Firebase
- Server-side token verification and an httpOnly session cookie
- Permissions enforced on the API, not just hidden in the UI

### 📱 Experience
- Responsive layout with a collapsible sidebar on mobile

## 🕵️ Who Did What, and When

Work stays visible, so nobody has to ask "who is on this?"

| Question | How TeamForge answers it |
|---|---|
| Who owns this task? | Every task has an **assignee** |
| Who created it? | The creator is stored with the task, and members can only edit their own |
| How far along is it? | **Status** and **priority** on every task |
| When is it due? | **Due dates**, with overdue tasks counted on the dashboard |
| How is the team doing? | Workspace and project analytics: total, overdue and completed |
| Who can change what? | **Roles** checked on the server for every action |

## 👥 Roles

| Role | What they can do |
|---|---|
| **Owner** | Full control, including members and roles |
| **Admin** | Create and edit tasks and projects, manage workspace settings |
| **Member** | View everything, edit only the tasks they created |

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React, TypeScript, Vite, React Router, TanStack Query, React Hook Form, Zod, Tailwind CSS, shadcn/ui |
| **Backend** | Node.js, Express, TypeScript, Passport, cookie-session |
| **Database** | MongoDB Atlas, Mongoose |
| **Auth** | Firebase Authentication (client), Firebase Admin SDK (server) |

## 🏗 Architecture

```mermaid
flowchart LR
    A["React client"] -->|"REST + session cookie"| B["Express API"]
    B --> C["Middleware: auth, roles, errors"]
    C --> D["Controllers"]
    D --> E["Services"]
    E --> F[("MongoDB")]
    B -.->|"verify ID token"| G["Firebase Admin"]
```

The backend is split into layers so each part has one job: routes map URLs, controllers handle requests, services hold the business logic and models describe the data.

## 🔐 How Authentication Works

1. The user signs in on the React app with Firebase (email or Google).
2. Firebase returns an ID token.
3. The app sends the token to `POST /api/auth/firebase`.
4. The server verifies it with Firebase Admin.
5. The server finds or creates the user in MongoDB and sets an **httpOnly session cookie**.
6. The browser sends that cookie automatically on every later request.

Tokens are never stored in localStorage.

## 💡 Engineering Highlights

- **Multi-tenancy:** every query is scoped to a workspace, and membership is checked before any data is returned
- **Role-based access control:** permissions are looked up per role and enforced by a guard on each protected action
- **Secure sessions:** Firebase tokens are verified on the server and swapped for an httpOnly cookie
- **Central error handling:** typed error codes and one handler keep responses consistent
- **Layered backend:** routes, controllers, services and models stay separate
- **TypeScript everywhere:** client and server, with schema validation on incoming data

## 📁 Project Structure

```
TeamForge/
├── backend/
│   └── src/
│       ├── config/        app, database and Firebase settings
│       ├── controllers/   request handlers
│       ├── services/      business logic
│       ├── models/        Mongoose schemas
│       ├── routes/        API routes
│       ├── middlewares/   auth, errors, async wrapper
│       ├── validation/    request schemas
│       ├── seeders/       role seeding
│       └── utils/         permissions and helpers
└── client/
    └── src/
        ├── components/    UI and feature components
        ├── page/          auth, invite and workspace pages
        ├── routes/        protected and public routes
        ├── context/       auth provider
        ├── hooks/         data hooks (TanStack Query)
        └── lib/           API client and Firebase setup
```

## 🚀 Run It Locally

**You need:** Node.js 20+, a MongoDB Atlas cluster and a Firebase project with Email/Password and Google sign-in turned on.

### 1. Clone

```bash
git clone https://github.com/Obaidkorai-678/TeamForge.git
cd TeamForge
```

### 2. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=8000
NODE_ENV=development
BASE_PATH=/api
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=a_long_random_string
FRONTEND_ORIGIN=http://localhost:5173
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_PRIVATE_KEY="your_private_key"
```

```bash
npm run seed
npm run dev
```

### 3. Frontend

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_APP_ID=your_app_id
```

```bash
npm run dev
```

Open **http://localhost:5173**

> ⚠️ Never upload `.env` files or your Firebase service account key to GitHub.

## 🔌 API Overview

All routes start with `/api` and need a session, except `POST /auth/firebase`.

| Area | Endpoints |
|---|---|
| **Auth** | `POST /auth/firebase` · `POST /auth/logout` |
| **User** | `GET /user/current` |
| **Workspace** | create · get · update · delete · members · analytics · change member role |
| **Member** | `POST /member/workspace/:inviteCode/join` |
| **Project** | create · list · get · update · delete · analytics |
| **Task** | create · list (filters + pagination) · get · update · delete |

## 🧠 What I Built and Learned

I started from the TeamSync MERN tutorial by [TechWithEmma](https://www.youtube.com/@TechWithEmma) and changed it in these ways:

- Replaced the original sign-in with **Firebase Authentication**: client flow, server token verification and session creation
- Fixed cookie and CORS problems between the Vite client and the API
- Fixed the mobile sidebar staying open after navigating
- Tested every endpoint by hand

## 🗺 Roadmap

- [ ] Real-time updates with WebSockets
- [ ] Email invitations
- [ ] File attachments on tasks
- [ ] Drag-and-drop Kanban board
- [ ] Automated tests and CI
- [ ] Docker setup

## 👨‍💻 Author

**Obaid Korai**
[GitHub](https://github.com/Obaidkorai-678) · [LinkedIn](https://www.linkedin.com/in/obaid-korai-17380b3b8)
# TeamForge
A multi-tenant project management platform built with React, TypeScript, Node.js, Express, MongoDB, and Firebase Authentication. Features workspace management, role-based access control, project and task tracking, and analytics.
