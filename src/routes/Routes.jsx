import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import NotFound from '../pages/notFound/NotFound';
import ProtectedRoute from './ProtectedRoute';
import DashboardLayout from '../layout/DashboardLayout';
import AdminRoute from './AdminRoute';
import JobSeekerRoute from './JobSeekerRoute';
import RecruiterRoute from './RecruiterRoute'
import Unauthorized from '../pages/Unauthorized/Unauthorized';
import { getJobById } from '../services/mockData';
import {
    AdminAnalytics,
    AdminDashboard,
    AppliedJobs,
    Candidate,
    Contact,
    FindJobs,
    HomePage,
    JobDetails,
    JobSeekerDashboard,
    JobsFind,
    Login,
    ManageCandidates,
    ManageJobs,
    ManagePostedJobs,
    ManageUsers,
    PasswordRecovery,
    PostJob,
    Pricing,
    Profile,
    ProfileUpdate,
    Recruiter,
    RecruiterAnalytics,
    RecruiterDashboard,
    Register,
    SaveJobs,
    Settings,
} from './lazyPages';

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        errorElement: <NotFound />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: '/contact',
                element: <Contact />
            },
            {
                path: '/pricing',
                element: <Pricing />
            },
            {
                path: '/jobs',
                element: <FindJobs />
            },
            {
                path: '/recruiters',
                element: <Recruiter />
            },
            {
                path: '/candidates',
                element: <Candidate />
            },
            {
                path: '/job-details/:id',
                element: <JobDetails />,
                loader: ({ params }) => getJobById(params.id)
            },
            // Auth Routes
            {
                path: 'login',
                element: <Login />
            },
            {
                path: 'register',
                element: <Register />
            },
            {
                path: 'profile-update',
                element: <ProfileUpdate />
            },
            {
                path: 'recover-password',
                element: <PasswordRecovery />
            },
            {
                path: '/unauthorized',
                element: <Unauthorized />
            },
            // Not Found Route
            {
                path: '*',
                element: <NotFound />
            }
        ]
    },
    {
        path: '/dashboard',
        element: <ProtectedRoute><DashboardLayout /></ProtectedRoute>,
        errorElement: <Unauthorized />,
        children: [
            // Admin Routes
            {
                path: 'admin/dashboard',
                element: <AdminRoute><AdminDashboard /></AdminRoute>
            },
            {
                path: 'admin/manage-users',
                element: <AdminRoute><ManageUsers /></AdminRoute>
            },
            {
                path: 'admin/manage-jobs',
                element: <AdminRoute><ManageJobs /></AdminRoute>
            },
            {
                path: 'admin/analytics',
                element: <AdminRoute><AdminAnalytics /></AdminRoute>
            },
            // Job Seeker Routes
            {
                path: 'job-seeker/dashboard',
                element: <JobSeekerRoute><JobSeekerDashboard /></JobSeekerRoute>
            },
            {
                path: 'job-seeker/browse-jobs',
                element: <JobSeekerRoute><JobsFind /></JobSeekerRoute>
            },
            {
                path: 'job-seeker/saved-jobs',
                element: <JobSeekerRoute><SaveJobs /></JobSeekerRoute>
            },
            {
                path: 'job-seeker/applied-jobs',
                element: <JobSeekerRoute><AppliedJobs /></JobSeekerRoute>
            },
            // Recruiter Routes
            {
                path: 'recruiter/dashboard',
                element: <RecruiterRoute><RecruiterDashboard /></RecruiterRoute>
            },
            {
                path: 'recruiter/post-job',
                element: <RecruiterRoute><PostJob /></RecruiterRoute>
            },
            {
                path: 'recruiter/manage-jobs',
                element: <RecruiterRoute><ManagePostedJobs /></RecruiterRoute>
            },
            {
                path: 'recruiter/manage-candidates',
                element: <RecruiterRoute><ManageCandidates /></RecruiterRoute>
            },
            {
                path: 'recruiter/analytics',
                element: <RecruiterRoute><RecruiterAnalytics /></RecruiterRoute>
            },
            // Common Routes for All Roles
            {
                path: 'profile',
                element: <ProtectedRoute><Profile /></ProtectedRoute>
            },
            {
                path: 'settings',
                element: <ProtectedRoute><Settings /></ProtectedRoute>
            }
        ]
    }
]);

export default router;