import axios from "axios";
import { VITE_REACT_URL } from "../../config";

const apiEndPoint = VITE_REACT_URL;

const Axios = (path, type, payload) => {
  const getLocalStorage = (key) => {
    try {
      const storedData = localStorage.getItem(key);
      // return storedData ? JSON.parse(storedData) : null;
      return storedData
    } catch (error) {
      console.error(`Error retrieving data from localStorage:`, error);
      return null;
    }
  };

  const token = getLocalStorage("authToken");
  
  // Conditional header based on path
  let Header;
  if (path === "auth/login") {
    // No authorization header for login
    Header = {
      // "Content-Type": "application/json",
    };
  } else {
    // Include authorization header for all other requests
    Header = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  }

  const axiosInstance = axios.create({
    baseURL: apiEndPoint,
    timeout: 100000,
    headers: Header,
  });

  try {
    if (type === "get") {
      return axiosInstance.get(path, payload);
    }
    if (type === "post") {
      return axiosInstance.post(path, payload);
    }
    if (type === "put") {
      return axiosInstance.put(path, payload);
    }
    if (type === "delete") {
      return axiosInstance.delete(path, payload);
    }
  } catch (error) {
    throw error;
  }
};

export default Axios;