import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard/Dashboard';
import Login from './pages/Login';
import ThreatIntelligence from './pages/ThreatIntelligence/ThreatIntelligence';

export default function Brandfence() {
	return (
		<div className='min-h-screen bg-gray-50'>
			<Routes>
				<Route path='/' element={<Login />} />
				<Route path='dashboard' element={<Dashboard />} />
				<Route path='threat-intelligence' element={<ThreatIntelligence />} />
			</Routes>
		</div>
	);
}
