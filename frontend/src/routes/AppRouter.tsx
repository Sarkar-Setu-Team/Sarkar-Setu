// import { Routes, Route } from 'react-router-dom';
// import ProtectedRoute from './ProtectedRoute';
// import PublicRoute from './PublicRoute';
// import CitizenRoutes from './CitizenRoutes';
// import AdminRoutes from './AdminRoutes';

// import LoginPage from '../pages/auth/LoginPage';
// import SignupPage from '../pages/auth/SignupPage';
// import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
// import ResetPasswordPage from '../pages/auth/ResetPasswordPage';
// import ProfileSetupPage from '../pages/onboarding/ProfileSetupPage';
// import LanguageSelectPage from '../pages/onboarding/LanguageSelectPage';
// import NotFoundPage from '../pages/NotFoundPage';

// export default function AppRouter() {
//   return (
//     <Routes>
//       {/* Public — landing/auth */}
//       <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
//       <Route path="/signup" element={<PublicRoute><SignupPage /></PublicRoute>} />
//       <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />
//       <Route path="/reset-password" element={<PublicRoute><ResetPasswordPage /></PublicRoute>} />

//       {/* Onboarding — right after signup, before dashboard */}
//       <Route path="/onboarding/language" element={<ProtectedRoute><LanguageSelectPage /></ProtectedRoute>} />
//       <Route path="/onboarding/profile" element={<ProtectedRoute><ProfileSetupPage /></ProtectedRoute>} />

//       {/* Citizen area */}
//       <Route path="/*" element={<ProtectedRoute requiredRole="citizen"><CitizenRoutes /></ProtectedRoute>} />

//       {/* Admin area */}
//       <Route path="/admin/*" element={<ProtectedRoute requiredRole="admin"><AdminRoutes /></ProtectedRoute>} />

//       <Route path="*" element={<NotFoundPage />} />
//     </Routes>
//   );
// }

import { Navigate, Route, Routes } from 'react-router-dom';

import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';
import CitizenRoutes from './CitizenRoutes';
import AdminRoutes from './AdminRoutes';

import LoginPage from '../pages/auth/LoginPage';
import SignupPage from '../pages/auth/SignupPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';

import ProfileSetupPage from '../pages/onboarding/ProfileSetupPage';
import LanguageSelectPage from '../pages/onboarding/LanguageSelectPage';

import NotFoundPage from '../pages/NotFoundPage';

export default function AppRouter() {
  return (
    <Routes>
      {/* Root */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Public authentication routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />

      <Route
        path="/signup"
        element={
          <PublicRoute>
            <SignupPage />
          </PublicRoute>
        }
      />

      <Route
        path="/forgot-password"
        element={
          <PublicRoute>
            <ForgotPasswordPage />
          </PublicRoute>
        }
      />

      <Route
        path="/reset-password"
        element={
          <PublicRoute>
            <ResetPasswordPage />
          </PublicRoute>
        }
      />

      {/* Onboarding */}
      <Route
        path="/onboarding/language"
        element={
          <ProtectedRoute>
            <LanguageSelectPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/onboarding/profile"
        element={
          <ProtectedRoute>
            <ProfileSetupPage />
          </ProtectedRoute>
        }
      />

      {/* Admin */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminRoutes />
          </ProtectedRoute>
        }
      />

      {/* Citizen */}
      <Route
        path="/*"
        element={
          <ProtectedRoute requiredRole="citizen">
            <CitizenRoutes />
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}