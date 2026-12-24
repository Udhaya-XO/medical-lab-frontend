import axios from "axios";
import { API_BASE_URL } from "./config";

const BASE_URL = `${API_BASE_URL}/tests`;

export function getAllTests() {
  return axios.get(BASE_URL);
}
