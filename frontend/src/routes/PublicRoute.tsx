// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../hooks/useAuth';

// interface PublicRouteProps {
//   children: React.ReactNode;
// }

// // Redirects logged-in users away from login/signup pages back to their dashboard
// export default function PublicRoute({ children }: PublicRouteProps) {
//   const { isAuthenticated } = useAuth();

//   if (isAuthenticated) {
//     return <Navigate to="/dashboard" replace />;
//   }

//   return <>{children}</>;
// }

import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface PublicRouteProps {
  children: React.ReactNode;
}

export default function PublicRoute({
  children,
}: PublicRouteProps) {
  const { isAuthenticated, user } = useAuth();

  /*
   * Only redirect authenticated users when we actually know
   * who the user is.
   */
  if (isAuthenticated && user) {
    if (user.role === 'admin') {
      return <Navigate to="/admin" replace />;
    }

    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}