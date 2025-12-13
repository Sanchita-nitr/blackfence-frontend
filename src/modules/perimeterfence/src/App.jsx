import { Route, Routes } from 'react-router-dom';
import PageWrapper from './components/Layout/PageWrapper';
import HomePage from './pages/Dashboard';
import Org from './pages/Organisation';
import Projects from './pages/Projects';
import Vulnerabilities from './pages/Vulnerabilities';
import Todo from './pages/Todo';
import Targets from './pages/Targets';
import ScanHistory from './pages/ScanHistory';
import ScanEngine from './pages/ScanEngine';
import VendorDirectoryPage from './pages/VendorDirectoryPage';
import VendorRisk360Page from './pages/VendorRisk360Page';
import ThreatInboxPage from './pages/ThreatInboxPage';
import Reports from './pages/ReportsPage';

function App() {
	return (
		<PageWrapper>
			<Routes>
				<Route path='dashboard' element={<HomePage />} />
				<Route path='organisation' element={<Org />} />
				<Route path='vulnerabilities' element={<Vulnerabilities />} />
				<Route path='projects' element={<Projects />} />
				<Route path='todo' element={<Todo />} />
				<Route path='targets' element={<Targets />} />
				<Route path='scan-history' element={<ScanHistory />} />
				<Route path='scan-engine' element={<ScanEngine />} />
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
