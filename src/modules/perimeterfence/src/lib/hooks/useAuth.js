import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { tokenStorage } from '../utils/authStorage';

export const useAuthCheck = () => {
	const navigate = useNavigate();
	const location = useLocation();

	useEffect(() => {
		const isAuthenticated = tokenStorage.isAuthenticated();
		const isLoginPage =
			location.pathname === '/' || location.pathname === '/login';

		// If not authenticated and not on login page, redirect to login
		if (!isAuthenticated && !isLoginPage) {
			navigate('/');
		}

		// If authenticated and on login page, redirect to home
		if (isAuthenticated && isLoginPage) {
			navigate('/dashboard');
		}
	}, [navigate, location.pathname]);

	return {
		isAuthenticated: tokenStorage.isAuthenticated(),
		user: tokenStorage.getAccessToken()
			? JSON.parse(sessionStorage.getItem('user') || 'null')
			: null,
	};
};

