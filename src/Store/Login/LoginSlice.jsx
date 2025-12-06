// src/Store/Login/LoginSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import Axios from '../../axiosConfig/axiosConfig';

// LOGIN THUNK – extracts real FastAPI validation message
export const loginUser = createAsyncThunk(
	'auth/login',
	async ({ email, password }, { rejectWithValue }) => {
		try {
			const response = await Axios('auth/login', 'post', { email, password });
			const data = response.data;

			// Save tokens
			localStorage.setItem('authToken', data.access_token);
			localStorage.setItem('isAuthenticated', 'true');
			if (data.refresh_token) {
				localStorage.setItem('refreshToken', data.refresh_token);
			}

			// ✅ CRITICAL: Save user data
			const userData = {
				user_id: data.user_id,
				role: data.role,
				onboarding: data.onboarding,
			};
			localStorage.setItem('userData', JSON.stringify(userData));

			return {
				access_token: data.access_token,
				refresh_token: data.refresh_token,
				role: data.role,
				user_id: data.user_id,
				onboarding: data.onboarding,
			};
		} catch (error) {
			let message = 'Login failed. Please try again.';

			// FastAPI/Pydantic 422 validation error
			if (error.response?.status === 422 && error.response.data?.detail) {
				const details = error.response.data.detail;
				if (Array.isArray(details) && details.length > 0) {
					message = details[0].msg; // e.g. "value is not a valid email address..."
				} else if (typeof details === 'string') {
					message = details;
				}
			}
			// Other backend errors
			else if (error.response?.data?.message) {
				message = error.response.data.message;
			} else if (error.response?.data?.error) {
				message = error.response.data.error;
			}

			console.log('Login rejected with message:', message);
			return rejectWithValue(message); // This goes to state.error AND result.payload
		}
	}
);

// LOGOUT THUNK – FULLY PRESERVED
export const logoutUser = createAsyncThunk(
	'auth/logout',
	async (_, { rejectWithValue }) => {
		try {
			await Axios('auth/logout', 'post', {});
			// Clear everything
			localStorage.removeItem('authToken');
			localStorage.removeItem('isAuthenticated');
			localStorage.removeItem('refreshToken');
			localStorage.removeItem('userData');
			localStorage.removeItem('apiKey');
			return { success: true };
		} catch (error) {
			// Even if API fails, clear local data
			localStorage.removeItem('authToken');
			localStorage.removeItem('isAuthenticated');
			localStorage.removeItem('refreshToken');
			localStorage.removeItem('userData');
			localStorage.removeItem('apiKey');

			const msg = error.response?.data?.message || 'Logout failed';
			return rejectWithValue(msg);
		}
	}
);

// ✅ Helper to restore user
const getSavedUser = () => {
	try {
		const saved = localStorage.getItem('userData');
		return saved ? JSON.parse(saved) : null;
	} catch {
		return null;
	}
};

// Initial state
const initialState = {
	user: getSavedUser(), // ✅ RESTORE USER
	token: localStorage.getItem('authToken') || null,
	isAuthenticated: localStorage.getItem('isAuthenticated') === 'true',
	isLoading: false,
	error: null,
};

// Slice
const loginSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		clearError: (state) => {
			state.error = null;
		},
		setRememberMe: (state, action) => {
			if (action.payload) {
				localStorage.setItem('rememberMe', 'true');
			} else {
				localStorage.removeItem('rememberMe');
			}
		},
		clearAuth: (state) => {
			state.user = null;
			state.token = null;
			state.isAuthenticated = false;
			state.error = null;
			localStorage.clear();
		},
		// ✅ Add reducer to update onboarding status
		updateOnboarding: (state, action) => {
			if (state.user) {
				state.user.onboarding = action.payload.onboarding;
			}
		},
	},
	extraReducers: (builder) => {
		builder
			// LOGIN
			.addCase(loginUser.pending, (state) => {
				state.isLoading = true;
				state.error = null;
			})
			.addCase(loginUser.fulfilled, (state, action) => {
				state.isLoading = false;
				state.isAuthenticated = true;
				state.token = action.payload.access_token;

				state.user = {
					user_id: action.payload.user_id,
					// ✅ REMOVED access_token from user object (already in state.token)
					role: action.payload.role,
					onboarding: action.payload.onboarding,
				};

				state.error = null;
			})
			.addCase(loginUser.rejected, (state, action) => {
				state.isLoading = false;
				state.isAuthenticated = false;
				state.user = null;
				state.token = null;
				state.error = action.payload || 'Login failed'; // THIS SHOWS IN UI
			})

			// LOGOUT – fully preserved
			.addCase(logoutUser.pending, (state) => {
				state.isLoading = true;
			})
			.addCase(logoutUser.fulfilled, (state) => {
				state.isLoading = false;
				state.isAuthenticated = false;
				state.user = null;
				state.token = null;
				state.error = null;
			})
			.addCase(logoutUser.rejected, (state, action) => {
				state.isLoading = false;
				state.isAuthenticated = false;
				state.user = null;
				state.token = null;
				state.error = action.payload;
			});
	},
});

export const { clearError, setRememberMe, clearAuth, updateOnboarding } =
	loginSlice.actions;
export default loginSlice.reducer;
