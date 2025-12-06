// api.js - Profile API Integration

// Configure your base URL here
const BASE_URL = import.meta.env.VITE_REACT_URL || 'https://blackfence.test.saptanglabs.com';
// For Create React App, use: import.meta.env.REACT_APP_API_URL
// For Vite, use: import.meta.env.VITE_API_URL
// Or simply hardcode it: const BASE_URL = 'https://your-api-domain.com';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Helper function to get auth headers (modify based on your auth setup)
const getHeaders = (isFormData = false) => {
  const headers = {};

  // Add authorization token if available
  const token = localStorage.getItem('authToken'); // or however you store auth
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // Only add Content-Type for JSON requests
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  return headers;
};

// Profile API endpoints
export const profileAPI = {
  // Handle Profile (POST /blackfence-api/profile/)
  handleProfile: async (profileData) => {
    const response = await fetch(`${BASE_URL}/blackfence-api/profile`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(profileData),
    });
    return handleResponse(response);
  },

  // Get Profile Data (POST /blackfence-api/profile/profile-details)
  getProfileDetails: async (requestData) => {
    const response = await fetch(`${BASE_URL}/blackfence-api/profile/profile-details`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(requestData),
    });
    return handleResponse(response);
  },

  // Get Tab Data (GET /blackfence-api/profile/{profile_id}/{tab})
  getTabData: async (profileId, tab) => {
    const response = await fetch(`${BASE_URL}/blackfence-api/profile/${profileId}/${tab}`, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  // Upload Logo (POST /blackfence-api/profile/logo)
  uploadLogo: async (formData) => {
    const response = await fetch(`${BASE_URL}/blackfence-api/profile/logo`, {
      method: 'POST',
      headers: getHeaders(true), // true indicates FormData
      body: formData,
    });
    return handleResponse(response);
  },

  // Update Profile (PATCH /blackfence-api/profile/update)
  updateProfile: async (updateData) => {
    const response = await fetch(`${BASE_URL}/blackfence-api/profile/update`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(updateData),
    });
    return handleResponse(response);
  },
};

export default profileAPI;