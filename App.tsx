
import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { NotificationProvider } from './context/NotificationContext';
import { BackgroundWorker } from './context/BackgroundWorker';
import { ThemeProvider } from './context/ThemeContext';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const Generate = lazy(() => import('./pages/Generate').then(module => ({ default: module.Generate })));
const HandDrawn = lazy(() => import('./pages/HandDrawn').then(module => ({ default: module.HandDrawn })));
const Pricing = lazy(() => import('./pages/Pricing').then(module => ({ default: module.Pricing })));
const Dashboard = lazy(() => import('./pages/Dashboard').then(module => ({ default: module.Dashboard })));
const Admin = lazy(() => import('./pages/Admin').then(module => ({ default: module.Admin })));
const Result = lazy(() => import('./pages/Result').then(module => ({ default: module.Result })));
const Auth = lazy(() => import('./pages/Auth').then(module => ({ default: module.Auth })));
const Profile = lazy(() => import('./pages/Profile').then(module => ({ default: module.Profile })));

// New Content Pages
const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));
const Terms = lazy(() => import('./pages/Terms').then(module => ({ default: module.Terms })));
const Privacy = lazy(() => import('./pages/Privacy').then(module => ({ default: module.Privacy })));

// Loading Component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh] bg-gray-50 dark:bg-gray-900">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500"></div>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <AuthProvider>
          <LanguageProvider>
            {/* Background Worker runs invisibly to process AI tasks */}
            <BackgroundWorker />
            <HashRouter>
              <Layout>
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/auth" element={<Auth />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/generate" element={<Generate />} />
                    <Route path="/hand-drawn" element={<HandDrawn />} />
                    <Route path="/pricing" element={<Pricing />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/result/:id" element={<Result />} />
                    
                    {/* Content Pages */}
                    <Route path="/about" element={<About />} />
                    <Route path="/terms" element={<Terms />} />
                    <Route path="/privacy" element={<Privacy />} />

                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Suspense>
              </Layout>
            </HashRouter>
          </LanguageProvider>
        </AuthProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;
