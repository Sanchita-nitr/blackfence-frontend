import axios from "axios";
import { VITE_REACT_URL } from "../../config";

// const apiEndPoint = import.meta.env.VITE_REACT_URL;
const apiEndPoint = VITE_REACT_URL;

const Axios = (path, type, payload) => {
  const getLocalStorage = (key) => {
    try {
      const storedData = localStorage.getItem(key);
      return storedData ? JSON.parse(storedData) : null;
    } catch (error) {
      console.error(`Error retrieving data from localStorage:`, error);
      return null;
    }
  };
  const apiKey = getLocalStorage("apiKey");
  const Header = {
    "x-access-token": apiKey,
    "Content-Type": "application/json",
  };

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
