/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './components/AuthProvider';
import { ProjectProvider } from './components/ProjectProvider';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/DashboardLayout';
import ProjectTimeline from './pages/ProjectTimeline';
import ProjectFiles from './pages/ProjectFiles';
import ProjectPayments from './pages/ProjectPayments';
import ContactInfo from './pages/ContactInfo';
import AdminDashboard from './pages/AdminDashboard';
import AdminProjectManager from './pages/AdminProjectManager';
import AdminFinance from './pages/AdminFinance';

function PrivateRoute({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) {
  const { user, loading } = useAuth();
  
  if (loading) return (
    <div className="h-screen w-screen flex items-center justify-center bg-brand-paper">
      <div className="animate-pulse font-serif text-2xl italic">Archiview...</div>
    </div>
  );
  
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />;
  if (!adminOnly && user.role === 'admin') return <Navigate to="/admin" replace />;
  
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <ProjectProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            
            <Route path="/" element={
              <PrivateRoute>
                <DashboardLayout />
              </PrivateRoute>
            }>
              <Route index element={<Navigate to="/timeline" replace />} />
              <Route path="timeline" element={<ProjectTimeline />} />
              <Route path="files" element={<ProjectFiles />} />
              <Route path="payments" element={<ProjectPayments />} />
              <Route path="contact" element={<ContactInfo />} />
            </Route>

            <Route path="/admin" element={
              <PrivateRoute adminOnly>
                <DashboardLayout />
              </PrivateRoute>
            }>
              <Route index element={<AdminDashboard />} />
              <Route path="projects/:projectId" element={<AdminProjectManager />} />
              <Route path="finance" element={<AdminFinance />} />
            </Route>
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ProjectProvider>
    </AuthProvider>
  );
}

