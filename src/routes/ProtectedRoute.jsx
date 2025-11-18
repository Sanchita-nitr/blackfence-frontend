// src/routes/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
	const isAuth = true; //localStorage.getItem("isAuthenticated") === "true";

	if (!isAuth) {
		return <Navigate to='/' replace />;
	}

	return children;
}
