// import { createContext, useEffect, useState, ReactNode } from 'react';
// import { useAuthStore } from '../store/authStore';

// interface AuthContextValue {
//   user: ReturnType<typeof useAuthStore.getState>['user'];
//   accessToken: string | null;
//   isAuthenticated: boolean;
//   setAuth: (user: any, accessToken: string) => void;
//   logout: () => void;
// }

// export const AuthContext = createContext<AuthContextValue | null>(null);

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const { user, accessToken, isAuthenticated, setAuth, clearAuth } = useAuthStore();
//   const [isInitialized, setIsInitialized] = useState(false);

//   useEffect(() => {
//     const token = localStorage.getItem('sarkar_setu_access_token');
//     if (token && !accessToken) {
//       setAuth(null, token);
//     }
//     setIsInitialized(true);
//   }, []);

//   const logout = () => {
//     clearAuth();
//     window.location.href = '/login';
//   };

//   if (!isInitialized) return null;

//   return (
//     <AuthContext.Provider value={{ user, accessToken, isAuthenticated, setAuth, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

import { createContext, useEffect, useState, ReactNode } from 'react';
import { useAuthStore } from '../store/authStore';

interface AuthContextValue {
  user: ReturnType<typeof useAuthStore.getState>['user'];
  accessToken: string | null;
  isAuthenticated: boolean;
  setAuth: (user: any, accessToken: string) => void;
  logout: () => void;
  isInitialized: boolean;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const {
    user,
    accessToken,
    isAuthenticated,
    setAuth,
    clearAuth,
  } = useAuthStore();

  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('sarkar_setu_access_token');

    /*
     * Do NOT mark the user as authenticated when we only have
     * a token but no user information.
     *
     * Otherwise ProtectedRoute sees:
     * isAuthenticated = true
     * user = null
     *
     * and can get stuck redirecting to /dashboard.
     */
    if (!token) {
      clearAuth();
    }

    setIsInitialized(true);
  }, [clearAuth]);

  const logout = () => {
    clearAuth();
    window.location.replace('/login');
  };

  if (!isInitialized) {
    return null;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated,
        setAuth,
        logout,
        isInitialized,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}