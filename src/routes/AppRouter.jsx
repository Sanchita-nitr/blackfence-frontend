import { lazy, Suspense, useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoadingSpinner from "../core/components/Loader";
import Login from "../pages/Login/Login";
import ProtectedRoute from "./ProtectedRoute";

const Breachfence = lazy(() => import("../modules/breachfence"));
const Brandfence = lazy(() => import("../modules/brandfence"));

export default function AppRouter() {
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication status on mount
    const checkAuth = () => {
      const authStatus = localStorage.getItem("isAuthenticated") === "true";
      setIsAuth(authStatus);
      setLoading(false);
    };

    checkAuth();
  }, []);

  // Show loading spinner while checking authentication
  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* Public route — redirect to dashboard if already logged in */}
        <Route
          path="/"
          element={
            isAuth ? (
              <Navigate to="/brandfence/dashboard" replace />
            ) : (
              <Login />
            )
          }
        />

        {/* Protected Routes */}
        <Route
          path="/breachfence/*"
          element={
            <ProtectedRoute>
              <Breachfence />
            </ProtectedRoute>
          }
        />
        <Route
          path="/brandfence/*"
          element={
            <ProtectedRoute>
              <Brandfence />
            </ProtectedRoute>
          }
        />

        {/* Catch all route - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}