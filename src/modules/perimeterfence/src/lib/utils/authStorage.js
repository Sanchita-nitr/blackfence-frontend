export const tokenStorage = {
  // Store tokens in session storage
  setTokens: (accessToken, refreshToken) => {
    sessionStorage.setItem('accessToken', accessToken);
    if (refreshToken) {
      sessionStorage.setItem('refreshToken', refreshToken);
    }
  },

  // Get access token from session storage
  getAccessToken: () => {
    return sessionStorage.getItem('accessToken');
  },

  // Get refresh token from session storage
  getRefreshToken: () => {
    return sessionStorage.getItem('refreshToken');
  },

  // Clear all tokens from session storage
  clearTokens: () => {
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('refreshToken');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!sessionStorage.getItem('accessToken');
  },
};

// Store user data in session storage
export const userStorage = {
  setUser: (userData) => {
    sessionStorage.setItem('user', JSON.stringify(userData));
  },

  getUser: () => {
    const userData = sessionStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  },

  clearUser: () => {
    sessionStorage.removeItem('user');
  },
};

// Clear all auth data
export const clearAuthData = () => {
  tokenStorage.clearTokens();
  userStorage.clearUser();
};
