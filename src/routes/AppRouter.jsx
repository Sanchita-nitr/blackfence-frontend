import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoadingSpinner from '../core/components/Loader';
import Login from '../pages/Login/Login';
import ProtectedRoute from './ProtectedRoute';
import Navbar from '../core/components/Navbar';
import { useInactivityLogout } from '../hooks/useSessionTimeout';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Onboarding from '../pages/Login/Onboarding';
import ProfilePage from '../pages/Login/ProfilePage';
import BlackFenceOverview from '../pages/Login/BlackFenceOverview';
import CommandCenter from '../pages/Login/CommandCenter';

const Botfence = lazy(() => import('../modules/botfence'));
const Perimeterfence = lazy(() => import('../modules/perimeterfence'));
const Breachfence = lazy(() => import('../modules/breachfence'));
const Brandfence = lazy(() => import('../modules/brandfence'));
const Usermanagement = lazy(() => import('../modules/usermanagement'));


export default function AppRouter() {
	const { isAuthenticated, isLoading, user } = useSelector(
		(state) => state.auth
	);

	useInactivityLogout({ enabled: isAuthenticated });

	if (isLoading) {
		return <LoadingSpinner />;
	}

	// If user logged in but NOT onboarded  force redirect to onboarding
	// if (isAuthenticated && user && user.onboarding === false) {
	// 	return <Navigate to="/onboarding" replace />;
	// }

	return (
		<>
			<ToastContainer
				position='top-center'
				autoClose={2500}
				hideProgressBar={false}
				closeOnClick
				pauseOnHover
				draggable={false}
			/>
			{isAuthenticated && <Navbar />}

			<Suspense fallback={<LoadingSpinner />}>
				<Routes>
					<Route
						path='/'
						element={
							!isAuthenticated ? (
								<Login />
							) : (
								<Navigate to='/brandfence/dashboard' replace />
							)
						}
					/>
					<Route element={<ProtectedRoute />}>
						<Route path='/admin/overview' element={<BlackFenceOverview />} />
						<Route path='/admin/command-center' element={<CommandCenter />} />
						<Route path='/onboarding' element={<Onboarding />} />
						<Route path='/profile' element={<ProfilePage />} />
						<Route path='botfence/*' element={<Botfence />} />
						<Route path='perimeterfence/*' element={<Perimeterfence />} />
						<Route path='breachfence/*' element={<Breachfence />} />
						<Route path='brandfence/*' element={<Brandfence />} />
						<Route path='/usermanagement' element={<Usermanagement />} />
					</Route>

					<Route path='*' element={<Navigate to='/' replace />} />
				</Routes>
			</Suspense>
		</>
	);
}

