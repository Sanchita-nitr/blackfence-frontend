import { lazy, Suspense, useState, useEffect } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import LoadingSpinner from '../core/components/Loader';
import Login from '../pages/Login/Login';
import ProtectedRoute from './ProtectedRoute';
import Navbar from '../core/components/Navbar';

const Botfence = lazy(() => import('../modules/botfence'));
const Perimeterfence = lazy(() => import('../modules/perimeterfence'));
const Breachfence = lazy(() => import('../modules/breachfence'));
const Brandfence = lazy(() => import('../modules/brandfence'));

export default function AppRouter() {
	const [isAuth, setIsAuth] = useState(false);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const loggedIn = localStorage.getItem("isAuthenticated") === "true";
		setIsAuth(loggedIn);
		setLoading(false);
	}, []);

	if (loading) return <LoadingSpinner />;

	return (
		<Suspense fallback={<LoadingSpinner />}>

  {isAuth && <Navbar />}   

  <Routes>
      <Route
        path="/"
        element={
          isAuth
            ? <Navigate to="/brandfence/dashboard" replace />
            : <Login setIsAuth={setIsAuth} />
        }
      />

      <Route element={<ProtectedRoute><Outlet /></ProtectedRoute>}>

        <Route path="breachfence/*" element={<Breachfence />} />
        <Route path="brandfence/*" element={<Brandfence />} />
        <Route path="botfence/*" element={<Botfence />} />
        <Route path="perimeterfence/*" element={<Perimeterfence />} />
        
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>

</Suspense>

	);
}
