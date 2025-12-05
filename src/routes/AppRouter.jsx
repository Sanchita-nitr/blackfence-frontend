import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoadingSpinner from '../core/components/Loader';
import Login from '../pages/Login/Login';
import ProtectedRoute from './ProtectedRoute';
import Navbar from '../core/components/Navbar';
import { useInactivityLogout } from '../hooks/useSessionTimeout'; // ← Your hook
import Onboarding from '../pages/Login/Onboarding';
import ProfilePage from '../pages/Login/ProfilePage';

const Botfence = lazy(() => import('../modules/botfence'));
const Perimeterfence = lazy(() => import('../modules/perimeterfence'));
const Breachfence = lazy(() => import('../modules/breachfence'));
const Brandfence = lazy(() => import('../modules/brandfence'));

export default function AppRouter() {
  const { isAuthenticated, isLoading,user } = useSelector((state) => state.auth);

  // ← CALL THE HOOK UNCONDITIONALLY
  // But inside, it will do nothing if not authenticated
  useInactivityLogout({ enabled: isAuthenticated });

  if (isLoading) return <LoadingSpinner />;

  return (
    <Suspense fallback={<LoadingSpinner />}>
      {isAuthenticated && <Navbar />}

      <Routes>
        <Route
  path="/"
  element={
    isAuthenticated
      ? (user?.onboarding
          ? <Navigate to="/brandfence/dashboard" replace />
          : <Navigate to="/onboarding" replace />
        )
      : <Login />
  }
/>

        <Route element={<ProtectedRoute />}>
        <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="botfence/*" element={<Botfence />} />
          <Route path="perimeterfence/*" element={<Perimeterfence />} />
          <Route path="breachfence/*" element={<Breachfence />} />
          <Route path="brandfence/*" element={<Brandfence />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}