// ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ProtectedRoute() {
  const { isAuthenticated, token } = useSelector((state) => state.auth);

  // This is the ONLY thing that should decide auth
  if (!isAuthenticated || !token) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}