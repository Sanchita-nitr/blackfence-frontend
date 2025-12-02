import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoadingSpinner from '../core/components/Loader';
import Login from '../pages/Login/Login';
import ProtectedRoute from './ProtectedRoute';
import Navbar from '../core/components/Navbar';
import { useInactivityLogout } from '../hooks/useSessionTimeout';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Botfence = lazy(() => import('../modules/botfence'));
const Perimeterfence = lazy(() => import('../modules/perimeterfence'));
const Breachfence = lazy(() => import('../modules/breachfence'));
const Brandfence = lazy(() => import('../modules/brandfence'));

export default function AppRouter() {
  const { isAuthenticated, isLoading } = useSelector((state) => state.auth);

  // Call hook unconditionally (safe)
  useInactivityLogout({ enabled: isAuthenticated });

  // CRITICAL: Show loader while auth is loading OR if authenticated but inside Suspense fallback
  // This prevents flash of Login or blank page during chunk loading
  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <>
	<ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable={false}
      />
      {isAuthenticated && <Navbar />}

      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* Root redirect based on auth status */}
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate to="/brandfence/dashboard" replace />
              ) : (
                <Login />
              )
            }
          />

          {/* All protected routes - ProtectedRoute will also check auth */}
          <Route element={<ProtectedRoute />}>
            <Route path="botfence/*" element={<Botfence />} />
            <Route path="perimeterfence/*" element={<Perimeterfence />} />
            <Route path="breachfence/*" element={<Breachfence />} />
            <Route path="brandfence/*" element={<Brandfence />} />
          </Route>

          {/* Optional: Public routes below if any */}

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}