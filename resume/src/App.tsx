

import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuth } from "@/components/auth/AuthProvider";
import Index from "./pages/Index";
import HomeModern from "./pages/HomeModern";
import BuilderPage from "./pages/BuilderPage";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import Blog from "./pages/Blog";
import BlogList from "./pages/BlogList";
import Admin from "./pages/Admin";
import About from "./pages/About";
import Help from "./pages/Help";
import NotFound from "./pages/NotFound";
import SharedResume from "./pages/SharedResume";
import ATSAnalysisPage from "./pages/ATSAnalysisPage";
import ATSCheckerPage from "./pages/ATSCheckerPage";
import BlogAnalytics from "./pages/BlogAnalytics";
import JobTracker from "./pages/JobTracker";
import { FeedbackWidget } from "./components/FeedbackWidget";

const queryClient = new QueryClient();

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route path="/" element={<HomeModern />} />
            <Route path="/legacy-home" element={<Index />} />
            <Route path="/resume-builder" element={<BuilderPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/help" element={<Help />} />
            <Route path="/r/:id" element={<SharedResume />} />
            <Route path="/ats-analysis" element={<ATSAnalysisPage />} />
            <Route path="/ats-analysis/:id" element={<ATSAnalysisPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/blogs" element={<BlogList />} />
            <Route path="/ats-checker" element={<ATSCheckerPage />} />
            <Route
              path="/blog"
              element={
                <ProtectedRoute>
                  <Blog />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              }
            />
            <Route
              path="/blog-analytics"
              element={
                <ProtectedRoute>
                  <BlogAnalytics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/job-tracker"
              element={
                <ProtectedRoute>
                  <JobTracker />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <FeedbackWidget />
          <Toaster />
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
