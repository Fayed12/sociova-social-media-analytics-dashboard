<div align="center">
  <img src="public/favIcon.png" alt="Sociova Logo" width="80" />

  # Sociova — Social Media Analytics Dashboard

  **A premium, AI-inspired social media analytics dashboard built to demonstrate advanced React skills, UI/UX design ability, and a professional-grade frontend architecture.**

  ![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
  ![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite)
  ![MUI](https://img.shields.io/badge/MUI-9-007FFF?style=flat-square&logo=mui)
  ![Recharts](https://img.shields.io/badge/Recharts-3-22B5BF?style=flat-square)
  ![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

  > Built by [Mohamed Fayed](https://github.com/Fayed12) — *A portfolio project to showcase my ability with AI-assisted design, React architecture, and modern UI development.*

</div>

---

## 📌 About The Project

**Sociova** is a full-featured social media analytics dashboard built entirely on the frontend using React 19 and Vite. The project uses a local `json-server` to simulate a REST API with fixed/mocked data — the purpose of this design is to demonstrate capability in:

- 🎨 Building pixel-perfect, Figma-based UI in React
- 📊 Creating complex, responsive data visualizations with Recharts
- 🧩 Architecting a scalable component system with CSS Modules
- ⚡ Implementing premium UX patterns (skeletons, animations, dark mode)
- 🔐 Understanding and applying frontend authentication flows

> **Note:** This is a portfolio/demo project. All data is fixed and mocked. There is no production backend.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🌑 **Dark Mode** | Full dark/light theme support using CSS custom properties |
| 📱 **Fully Responsive** | Mobile-first design, scales from 320px to 4K screens |
| 🦴 **Skeleton Loaders** | Beautiful shimmer loading states on all data pages |
| 🎞️ **Staggered Animations** | Cards and charts animate in with a `fadeInUp` sequence on load |
| 📊 **5 Analytics Pages** | Overview, Analytics, Content, Audience, and Smart Insights |
| 🗃️ **MUI Data Table** | Fully paginated MUI table with custom theming on the Content page |
| 📈 **Recharts Integration** | Line, Area, Bar, and Donut charts, all fully responsive |
| 🔐 **Auth Flow** | Login with email/password, "Remember Me", route-based session |
| 🧭 **React Router v7** | Full client-side routing with protected layout |

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── dashboard/
│   │   ├── charts/             # All Recharts chart components
│   │   │   ├── EngagementChart.jsx
│   │   │   ├── ActiveHoursChart.jsx
│   │   │   ├── VelocityAreaChart.jsx
│   │   │   ├── TopRegionsList.jsx
│   │   │   ├── AnalyticsEngagementChart.jsx
│   │   │   ├── ContentTypeBarChart.jsx
│   │   │   └── PlatformDonutChart.jsx
│   │   ├── tables/             # MUI Table component
│   │   │   └── ContentTable.jsx
│   │   ├── header/
│   │   ├── side-bar/
│   │   ├── custom-tooltip/
│   │   └── dashboard-footer/
│   ├── ui/                     # Reusable UI primitives (Button, Input)
│   └── landing/                # Landing page components
│
├── pages/
│   ├── dashboard-layout/
│   │   ├── overview-page/      # Summary KPIs and engagement chart
│   │   ├── analytics-page/     # Deep analytics with 3 charts
│   │   ├── content-page/       # Content performance + MUI table
│   │   ├── audience-page/      # Audience demographics & velocity
│   │   └── insights-page/      # AI-styled Smart Insights cards
│   ├── login-Page/
│   ├── landing-page/
│   ├── error-page/
│   ├── loading-page/
│   └── offline-page/
│
├── services/                   # All Axios data-fetching services
│   ├── overviewServices.js
│   ├── analyticsServices.js
│   ├── contentServices.js
│   ├── audienceServices.js
│   ├── insightsServices.js
│   ├── checkUser.js
│   └── getAllUsers.js
│
├── context/auth/               # React Context for user auth state
├── hooks/                      # Custom React hooks
├── layouts/                    # MainDashboard shell layout
├── router/                     # React Router v7 route config
└── index.css                   # Global design tokens (CSS variables)
```

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19 | Core UI framework |
| **Vite** | 8 | Build tool & dev server |
| **React Router** | 7 | Client-side routing |
| **MUI (Material UI)** | 9 | Data Table, Pagination components |
| **Recharts** | 3 | All chart visualizations |
| **Axios** | 1.x | HTTP client for data fetching |
| **JSON Server** | 1.x | Local mock REST API from `data.json` |
| **React Hook Form** | 7 | Login form state & validation |
| **React Toastify** | 11 | Toast notifications |
| **React Icons** | 5 | All SVG icons |
| **Concurrently** | 9 | Run Vite + JSON Server simultaneously |
| **CSS Modules** | — | Scoped, component-level styling |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your machine:

- [Node.js](https://nodejs.org/) **v18 or higher**
- [npm](https://www.npmjs.com/) **v9 or higher**

### 1. Clone the Repository

```bash
git clone https://github.com/Fayed12/sociova-social-media-analytics-dashboard.git
cd sociova-social-media-analytics-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example environment file and fill in your values:

```bash
cp Example.env .env
```

Open `.env` and set your [EmailJS](https://www.emailjs.com/) credentials (used for the contact form on the landing page):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

> **Note:** The dashboard analytics features work without EmailJS. These keys are only needed for the landing page contact form.

### 4. Run the Development Server

This single command starts **both** the Vite frontend and the JSON Server API simultaneously:

```bash
npm run dev:all
```

| Service | URL |
|---|---|
| **Frontend (React App)** | http://localhost:5173 |
| **Mock API (JSON Server)** | http://localhost:3000 |

---

## 🔑 Demo Login Credentials

The project uses a fixed user stored in `data.json`. Use these credentials to log in:

| Field | Value |
|---|---|
| **Email** | `mohamed@gmail.com` |
| **Password** | `1234546` |

---

## 📄 Available Scripts

| Script | Command | Description |
|---|---|---|
| **Dev (All)** | `npm run dev:all` | Start frontend + mock API together ✅ |
| **Frontend only** | `npm run dev` | Start only the Vite dev server |
| **API only** | `npm run server` | Start only the JSON Server on port 3000 |
| **Build** | `npm run build` | Create a production bundle |
| **Preview** | `npm run preview` | Preview the production build locally |
| **Lint** | `npm run lint` | Run ESLint code quality checks |

---

## 📸 Dashboard Pages

| Page | Route | Description |
|---|---|---|
| **Overview** | `/dashboard/overview` | Top KPI cards + Engagement Line chart |
| **Analytics** | `/dashboard/analytics` | Engagement, Content Type Bar, Platform Donut charts |
| **Content** | `/dashboard/content` | Metrics cards + paginated MUI data table |
| **Audience** | `/dashboard/audience` | Active Hours heatmap, Top Regions, Engagement Velocity chart |
| **Smart Insights** | `/dashboard/insights` | AI-styled recommendation, warning, and opportunity cards |

---

## 🔐 Authentication Notes

> This project implements a **frontend-only authentication flow** for demonstration purposes only.

- Login credentials are validated against `data.json` via JSON Server
- The user session is stored in React Context
- "Remember Me" persists the session to `localStorage` (password is stripped before saving)
- **This is NOT production-safe.** A real application would require a secure backend with hashed passwords and HttpOnly cookies/JWTs

---

## 👤 Author

<div align="center">

**Mohamed Fayed**

*Frontend Developer — React, UI/UX Design*

[![GitHub](https://img.shields.io/badge/GitHub-Fayed12-181717?style=flat-square&logo=github)](https://github.com/Fayed12)

</div>

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">
  <sub>Built with ❤️ by Mohamed Fayed — 2026 Sociova Inc.</sub>
</div>
