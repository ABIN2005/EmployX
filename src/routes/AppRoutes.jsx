import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../components/layout/MainLayout'
import { ProtectedRoute, RoleRoute } from '../components/shared/ProtectedRoute'
import { Admin } from '../pages/Admin'
import { Applications } from '../pages/Applications'
import { Dashboard } from '../pages/Dashboard'
import { JobDetail } from '../pages/JobDetail'
import { Jobs } from '../pages/Jobs'
import { Landing } from '../pages/Landing'
import { Login } from '../pages/Login'
import { Profile } from '../pages/Profile'
import { ResumeAnalyzer } from '../pages/ResumeAnalyzer'
import { RecruiterApplicants } from '../pages/RecruiterApplicants'
import { RecruiterPost } from '../pages/RecruiterPost'
import { Signup } from '../pages/Signup'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/app/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="jobs/:id" element={<JobDetail />} />
        <Route path="applications" element={<Applications />} />
        <Route path="profile" element={<Profile />} />
        <Route path="resume-analyzer" element={<ResumeAnalyzer />} />

        <Route
          path="recruiter/post"
          element={
            <RoleRoute roles={['recruiter']}>
              <RecruiterPost />
            </RoleRoute>
          }
        />
        <Route
          path="recruiter/applicants"
          element={
            <RoleRoute roles={['recruiter']}>
              <RecruiterApplicants />
            </RoleRoute>
          }
        />

        <Route
          path="admin"
          element={
            <RoleRoute roles={['admin']}>
              <Admin />
            </RoleRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
