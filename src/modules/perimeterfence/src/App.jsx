import { Route, Routes, useLocation } from 'react-router-dom';
import PageWrapper from './components/Layout/PageWrapper';
import HomePage from './pages/HomePage';
import VendorDirectoryPage from './pages/VendorDirectoryPage';
import VendorRisk360Page from './pages/VendorRisk360Page';
import ThreatInboxPage from './pages/ThreatInboxPage';
import LoginPage from './pages/LoginPage';
import { useAuthCheck } from './lib/hooks/useAuth';
import Reports from './pages/ReportsPage';
import { store } from './store/store';

function App() {
	const location = useLocation();
	useAuthCheck(); // This will handle redirects based on authentication status

	const isLoginPage =
		location.pathname === '/' || location.pathname === '/login';

	return (
		<>
			{isLoginPage ? (
				<Routes>
					<Route path='/' element={<LoginPage />} />
				</Routes>
			) : (
				<PageWrapper store={store}>
					<Routes>
						<Route path='/dashboard' element={<HomePage />} />
						<Route path='/vendor-directory' element={<VendorDirectoryPage />} />
						<Route path='/vendor-risk-360' element={<VendorRisk360Page />} />
						<Route path='/threat-inbox' element={<ThreatInboxPage />} />
						<Route path='/reports' element={<Reports />} />
					</Routes>
				</PageWrapper>
			)}
		</>
	);
}

export default App;
