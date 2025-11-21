import { lazy, Suspense, useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LoadingSpinner from '../core/components/Loader';
import Login from '../pages/Login/Login';
import ProtectedRoute from './ProtectedRoute';
import Navbar from '../core/components/Navbar';

// Import from the root index files
const Botfence = lazy(() => import('../modules/botfence'));
const Perimeterfence = lazy(() => import('../modules/perimeterfence'));
const Breachfence = lazy(() => import('../modules/breachfence'));
const Brandfence = lazy(() => import('../modules/brandfence'));

export default function AppRouter() {
	const [isAuth, setIsAuth] = useState(false);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// Check authentication status on mount
		const checkAuth = () => {
			const authStatus = localStorage.getItem('isAuthenticated') === 'true';
			setIsAuth(authStatus);
			setLoading(false);
		};

		checkAuth();

		// Listen for storage changes (login/logout from other tabs)
		const handleStorageChange = (e) => {
			if (e.key === 'isAuthenticated') {
				setIsAuth(e.newValue === 'true');
			}
		};

		window.addEventListener('storage', handleStorageChange);

		// Listen for custom auth events (login/logout from same tab)
		const handleAuthChange = () => {
			const authStatus = localStorage.getItem('isAuthenticated') === 'true';
			setIsAuth(authStatus);
		};

		window.addEventListener('authChange', handleAuthChange);

		return () => {
			window.removeEventListener('storage', handleStorageChange);
			window.removeEventListener('authChange', handleAuthChange);
		};
	}, []);

	// Show loading spinner while checking authentication
	if (loading) {
		return <LoadingSpinner />;
	}

	return (
		<Suspense fallback={<LoadingSpinner />}>
			<Routes>
				{/* Public route */}
				<Route
					path='/'
					element={
						isAuth ? <Navigate to='/brandfence/dashboard' replace /> : <Login setIsAuth={setIsAuth} />
					}
				/>
				
				{/* Protected Routes with Navbar */}
				<Route
					path='/'
					element={
						<ProtectedRoute>
							<Navbar />
						</ProtectedRoute>
					}
				>
					<Route path='breachfence/*' element={<Breachfence />} />
					<Route path='brandfence/*' element={<Brandfence />} />
					<Route path='botfence/*' element={<Botfence />} />
					<Route path='perimeterfence/*' element={<Perimeterfence />} />
				</Route>

				{/* Catch all route - redirect to home */}
				<Route path='*' element={<Navigate to='/' replace />} />
			</Routes>
		</Suspense>
	);
}