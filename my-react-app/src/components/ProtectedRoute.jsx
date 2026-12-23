// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // 1. If it's still checking the backend, show a simple loading screen
  if (loading) {
    return <div style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>Loading...</div>;
  }

  // 2. If it finished checking and there is no user, kick to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. If they are logged in, show the protected page!
  return children;
}