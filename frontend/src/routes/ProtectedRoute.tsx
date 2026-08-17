// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../hooks/useAuth';

// interface ProtectedRouteProps {
//   children: React.ReactNode;
//   requiredRole?: 'citizen' | 'admin';
// }

// export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
//   const { isAuthenticated, user } = useAuth();

//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }

//   if (requiredRole && user?.role !== requiredRole) {
//     return <Navigate to="/dashboard" replace />;
//   }

//   return <>{children}</>;
// }

import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'citizen' | 'admin';
}

export default function ProtectedRoute({
  children,
  requiredRole,
}: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  /*
   * No authenticated session → login.
   */
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  /*
   * We should never silently redirect a user with an unknown role
   * to /dashboard. That creates a redirect loop.
   *
   * If authentication exists but user information is missing,
   * send the user to login so the session can be established again.
   */
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  /*
   * Role mismatch.
   */
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}