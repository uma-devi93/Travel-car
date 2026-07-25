import axios from "axios";

// Dynamic API URL Setup (with Fallback to your new Render Backend)
const getBaseUrl = () => {
  if (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  return "https://travel-car-2.onrender.com"; // ✅ Updated Render URL
};

const API = axios.create({
  baseURL: getBaseUrl(),
});

export default API;