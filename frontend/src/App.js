import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';

import Login from './components/Login';
import BitbucketDashboard from './components/BitbucketDashboard';
import ContributionsDashboard from './components/ContributionsDashboard';
import StudentSignup from './components/students/StudentSignup';
import AdminLogin from './components/Admin/Adminlogin';
import AdminSignup from './components/Admin/AdminSignup';
import AdminDashboard from './components/AdminDashboard';
import NewAdminDashboard from './components/NewAdminDashboard';
import ContributorsDashboard from './components/ContributorsDashboard';
import WorkspaceDashboard from './components/WorkspaceDashboard';
import Manage from './components/Admin/Manage';
import Groups2 from './components/Admin/Groups2';
import RepositoryAnalytics from './components/Admin/RepositoryAnalytics';

// ✅ Import your Intern Dashboard from src
import InternDashboard from './InternDashboard';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const workspace = localStorage.getItem('bitbucketWorkspace');
  const accessToken = localStorage.getItem('bitbucketToken');

  return workspace && accessToken ? children : <Navigate to="/" replace />;
};

// Admin Protected Route Component
const AdminProtectedRoute = ({ children }) => {
  const adminInfo = localStorage.getItem('adminInfo');

  return adminInfo ? children : <Navigate to="/adminlogin" replace />;
};

// Intern Protected Route Component (optional but recommended)
const InternProtectedRoute = ({ children }) => {
  const internInfo = localStorage.getItem('userData'); // Assuming Google login saves intern data

  return internInfo ? children : <Navigate to="/" replace />;
};

function App() {
  return (
    <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <BitbucketDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/workspace/:workspace/repo/:repoSlug/contributions"
          element={<ContributionsDashboard />}
        />
        <Route path="/adminsignup" element={<AdminSignup />} />
        <Route path="/studentsignup" element={<StudentSignup />} />
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/new-dashboard"
          element={
            <AdminProtectedRoute>
              <NewAdminDashboard />
            </AdminProtectedRoute>
          }
        />
        <Route path="/workspaces" element={<WorkspaceDashboard />} />
        <Route path="/contributors" element={<ContributorsDashboard />} />
        <Route path="/workspace/:workspaceName" element={<BitbucketDashboard />} />
        <Route
          path="/admin/manage"
          element={
            <AdminProtectedRoute>
              <Manage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/analytics/:workspaceName/:repoSlug"
          element={
            <AdminProtectedRoute>
              <RepositoryAnalytics />
            </AdminProtectedRoute>
          }
        />
        <Route path="/groups2" element={<Groups2 />} />

        {/* ✅ Intern Dashboard Route */}
        <Route
          path="/intern/dashboard"
          element={
            <InternProtectedRoute>
              <InternDashboard />
            </InternProtectedRoute>
          }
        />
      </Routes>
    </GoogleOAuthProvider>
  );
}

export default App;
