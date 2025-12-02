// App.jsx - Simplified
import { Route, Routes } from 'react-router-dom';
import PageWrapper from './components/Layout/PageWrapper';
import HomePage from './pages/Dashboard';
import VendorDirectoryPage from './pages/VendorDirectoryPage';
import VendorRisk360Page from './pages/VendorRisk360Page';
import ThreatInboxPage from './pages/ThreatInboxPage';
import Reports from './pages/ReportsPage';

function App() {
	return (
		<PageWrapper>
			<Routes>
				<Route path='dashboard' element={<HomePage />} />
				<Route path='vendor-directory' element={<VendorDirectoryPage />} />
				<Route path='vendor-risk-360' element={<VendorRisk360Page />} />
				<Route path='threat-inbox' element={<ThreatInboxPage />} />
				<Route path='reports' element={<Reports />} />
				<Route path='*' element={<HomePage />} />
			</Routes>
		</PageWrapper>
	);
}

export default App;