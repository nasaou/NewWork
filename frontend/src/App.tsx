import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Dashboard } from "./pages/Dashboard";
import { PostJob } from "./pages/recruiter/PostJob";
import { MyJobs } from "./pages/recruiter/MyJobs";
import { EditJob } from "./pages/recruiter/EditJob";
import { JobApplicants } from "./pages/recruiter/JobApplicants";
import { ShortlistedCandidates } from "./pages/recruiter/ShortlistedCandidates";
import { JobMatches } from "./pages/recruiter/JobMatches";
import { Stats } from "./pages/Stats";
import { CandidateProfile } from "./pages/candidate/Profile";
import { JobFeed } from "./pages/candidate/JobFeed";
import { Applications } from "./pages/candidate/Applications";
import { Messages } from "./pages/Messages";
import { MainLayout } from "./layouts/MainLayout";
import { GuestLayout } from "./layouts/GuestLayout";

import { LandingPage } from "./pages/landing/LandingPage";

const PrivateRoute = ({ children }: { children?: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  return isAuthenticated ? children || <Outlet /> : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Guest Routes */}
          <Route element={<GuestLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Protected Routes */}
          <Route
            element={
              <PrivateRoute>
                <MainLayout />
              </PrivateRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Recruiter */}
            <Route path="/post-job" element={<PostJob />} />
            <Route path="/my-jobs" element={<MyJobs />} />
            <Route path="/shortlisted" element={<ShortlistedCandidates />} />
            <Route path="/jobs/:id/applications" element={<JobApplicants />} />
            <Route path="/jobs/:id/matches" element={<JobMatches />} />
            <Route path="/jobs/:id/edit" element={<EditJob />} />

            {/* Shared */}
            <Route path="/messages" element={<Messages />} />
            <Route path="/stats" element={<Stats />} />

            {/* Candidate */}
            <Route path="/profile" element={<CandidateProfile />} />
            <Route path="/jobs" element={<JobFeed />} />
            <Route path="/applications" element={<Applications />} />
          </Route>

          {/* Default Redirect */}
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
