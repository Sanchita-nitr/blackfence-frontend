/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';
import { config } from '../lib/config';

// dev logger (silent in prod)
const logOnDev = (message, payload) => {
  console.log(message, payload);
};

const host = `${config.API_BASE_URL}`;
export const apiClient = axios.create({
  baseURL: host,
});

apiClient.interceptors.request.use((request) => {
  const { method, url } = request;
  logOnDev(`🚀 [${method?.toUpperCase()}] ${url} | Request`, request);

  // Get token from session storage and add to headers
  const token = sessionStorage.getItem('accessToken');
  if (token) {
    request.headers.Authorization = `Bearer ${token}`;
  }

  return request;
});

apiClient.interceptors.response.use(
  (response) => {
    const { method, url } = response.config;

    logOnDev(
      `✨ [${method?.toUpperCase()}] ${url} | Response ${response.status}`,
      response
    );
    return response;
  },

  (error) => {
    // Handle 401 Unauthorized - token expired or invalid
    if (error.response?.status === 401) {
      // Clear tokens from session storage
      sessionStorage.removeItem('accessToken');
      sessionStorage.removeItem('refreshToken');
      sessionStorage.removeItem('user');

      // Redirect to login page if not already there
      if (window.location.pathname !== '/') {
        window.location.href = '/';
      }
    }

    return Promise.reject(error);
  }
);

// For S3 etc.
export const axiosClientS3 = axios.create();
