# JobBox

JobBox is a frontend-only job portal demo built with React and Vite. It has public job discovery pages and separate dashboard experiences for job seekers, recruiters, and admins. The project uses local JSON seed files and browser storage; it does not connect to a production API or database.

**Live demo:** [job-box1.netlify.app](https://job-box1.netlify.app/)

## Features

- Browse and search job listings, view job details, and browse recruiter and candidate profiles.
- Job seekers can register locally, save jobs, submit applications, and review their applications.
- Recruiters can post and remove demo listings and review or cancel applications to their jobs.
- Admins can review and remove demo users and job listings.
- Responsive public pages and role-specific dashboards.
- Demo data changes persist in the current browser's `localStorage`.

## Technology

| Area | Technologies |
| --- | --- |
| UI | React 18, React Router, Tailwind CSS, DaisyUI |
| Build | Vite |
| State | React Context API and browser `localStorage` |
| Charts and UI utilities | Recharts, Swiper, Motion, SweetAlert2, React Toastify |
| Seed data | JSON files in `public/` |
| Hosting | Netlify |

## Run locally

### Requirements

- Node.js 20 or newer
- npm

### Setup

```sh
git clone https://github.com/RaiyanJiyon/job-box-client.git
cd job-box-client
npm install
npm run dev
```

Vite prints the local development URL in the terminal. Other available commands:

```sh
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

No API server or environment variables are needed for the demo.

## Demo accounts

Use these pre-seeded accounts to try each role:

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@jobbox.demo` | `jobbox-demo` |
| Recruiter | `recruiter@jobbox.demo` | `jobbox-demo` |
| Job seeker | `alex@jobbox.demo` | `jobbox-demo` |
| Job seeker | `jamie@jobbox.demo` | `jobbox-demo` |

Registration creates another local demo account. Password recovery does not send email. Seed collections load from JSON files in `public/` on first use, then the app stores updates in this browser's local storage. Clear the site's local storage to restore the original seeded data.

## Demo limitations

This project is a browser-only demonstration. Accounts, passwords, sessions, jobs, saved jobs, and applications are stored in client-accessible browser storage. Route guards run in the frontend and do not provide server-enforced authorization. Password recovery does not send messages, and there is no backend persistence or cross-device sync. Do not use real credentials or personal information.

Some dashboard analytics are placeholder/demo content. In particular, the admin analytics page is currently a placeholder, and the job edit controls shown in some listings are not implemented.

## Links

- [Live site](https://job-box1.netlify.app/)
- [GitHub repository](https://github.com/RaiyanJiyon/job-box-client)
