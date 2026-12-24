import axios from "axios";
import { API_BASE_URL } from "./config";

const API_URL = `${API_BASE_URL}/auth`;

// ================= LOGIN (PATIENT / TECHNICIAN) =================
export const loginUser = ({ email, password, role }) => {
  return axios.post(`${API_URL}/login`, {
    email,
    password,
    role, // "PATIENT" | "TECHNICIAN"
  });
};

// ================= REGISTER (PATIENT ONLY) =================
export const registerUser = (data) => {
  return axios.post(`${API_URL}/register`, data);
};
