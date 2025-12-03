import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import SessionAnalysis from './pages/SessionAnalysis';
import TestPdf from './pages/TestPdf';
export default function Botfence() {
	return (
		<div className='min-h-screen p-4 space-y-4 bg-gray-50'>
			<Routes>
				<Route path='/' element={<Login />} />
				<Route path='dashboard' element={<Dashboard />} />
				<Route
					path='session-and-behaviour-analysis'
					element={<SessionAnalysis />}
				/>
				<Route path="/testpdf" element={<TestPdf />} />
			</Routes>
		</div>
	);
}
