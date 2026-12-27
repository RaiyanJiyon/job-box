# **Job Box**  
![JobBox Banner](https://i.ibb.co.com/Y43Jtxj1/project-banner.png)

**JobBox** is a modern job portal platform that connects **job seekers, recruiters, and administrators**. It provides a seamless experience for job seekers to browse and apply for jobs, recruiters to post and manage job listings, and administrators to oversee platform operations.

🚀 **Live Demo:** [JobBox](https://job-box1.netlify.app/)

---

## 📖 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Installation](#installation)
- [Local Demo Data](#local-demo-data)
- [Usage](#usage)
- [User Roles](#user-roles)
- [Admin Dashboard](#admin-dashboard)
- [Live Demo & Repository](#live-demo--repository)

---

<h2 id="features" styles="hidden">✨ Features</h2>

- **Demo Accounts** – Preview the Admin, Recruiter, and Job Seeker experiences without a server.
- **Job Management** – Recruiters can add and delete local demo job listings.
- **Job Applications** – Job seekers can browse and apply for jobs.
- **Saved Jobs** – Job seekers can save jobs for later.
- **Recruiter Dashboard** – Manage job postings and view applied candidates.
- **Admin Panel** – Manage users and job listings across the platform.
- **Browser-Only Data** – Jobs, users, saved jobs, and applications are seeded from local JSON files and persisted in browser storage.
- **Responsive UI** – Built with **React and Tailwind CSS** for a smooth user experience.

---

<h2 id="technology-stack" styles="hidden">🛠️ Technology Stack</h2>

| Category           | Technologies Used                                           |
| ------------------ | ----------------------------------------------------------- |
| **Frontend**       | React, React Router, Tailwind CSS, Recharts |
| **Data**           | Static JSON seeds, browser `localStorage` |
| **State Management** | React Context API |
| **Notifications**  | SweetAlert2, React Toastify                                |
| **Hosting**        | Netlify                       |

---

<h2 id="installation" styles="hidden">🛠 Installation</h2>

### Prerequisites

- **Node.js** (>= 20)

### Steps

1. **Clone the repository**

   ```sh
   git clone https://github.com/RaiyanJiyon/job-box-client.git
   cd job-box-client
   ```

2. **Install dependencies**

   ```sh
   npm install
   ```

3. **Run the development server**
   ```sh
   npm run dev
   ```

---

<h2 id="local-demo-data" styles="hidden">🗂️ Local Demo Data</h2>

No API server or environment variables are required. The app fetches its seed data from JSON files in `public/` and stores demo changes in this browser's `localStorage`.

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@jobbox.demo` | `jobbox-demo` |
| Recruiter | `recruiter@jobbox.demo` | `jobbox-demo` |
| Job Seeker | `alex@jobbox.demo` | `jobbox-demo` |
| Job Seeker | `jamie@jobbox.demo` | `jobbox-demo` |

The JSON accounts and browser-only sign-in are for demonstration only; they do not provide real authentication, authorization, or secure storage. Do not enter real credentials or personal information. To restore the original sample data, clear this site's local storage.

---

<h2 id="usage" styles="hidden">🚀 Usage</h2>

### User Registration & Authentication
- Register and sign in with a local demo account, or use the pre-seeded demo accounts above. No email is sent.

### Job Seekers
1. Browse all job postings.
2. Save jobs for later.
3. Apply for jobs.
4. View applied jobs in their dashboard.

### Recruiters
1. Post job listings.
2. Manage their job postings.
3. View all job seekers who applied to their jobs.

### Admins
1. Review and delete demo user accounts.
2. Review and remove demo job postings.
3. View platform analytics.

---

<h2 id="user-roles" styles="hidden">👤 User Roles</h2>

| Role       | Permissions |
|------------|------------|
| **Admin**  | Review and delete demo users and job posts |
| **Recruiter** | Post and delete demo jobs, review applications |
| **Job Seeker** | Browse, save, and apply for jobs |

---

<h2 id="admin-dashboard">📊 Admin Dashboard</h2>

The admin dashboard provides tools to:
- View all **job applications**.
- Manage **users and roles**.
- Delete inappropriate **job postings**.
- Oversee platform statistics.

---

<h2 id="live-demo--repository">🌍 Live Demo & Repository</h2>

- **Live Site:** [JobBox](https://job-box1.netlify.app/)
- **GitHub Repository:** [GitHub Link](https://github.com/RaiyanJiyon/job-box-client.git)

---

🚀 **Start exploring job opportunities or hiring the right talent with JobBox!** 💼🎯