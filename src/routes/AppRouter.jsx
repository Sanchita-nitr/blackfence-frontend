import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoadingSpinner from "../core/components/Loader";
import Login from "../pages/Login/Login";
import ProtectedRoute from "./ProtectedRoute";

const Breachfence = lazy(() => import("../modules/breachfence"));
const Brandfence = lazy(() => import("../modules/brandfence"));

export default function AppRouter() {
  const isAuth = localStorage.getItem("isAuthenticated") === "true";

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
      </Routes>
    </Suspense>
  );
}
