import axios from "axios";
import { BASE_URL } from "../config/api";

export const loginUser = async (email, password) => {
  return axios.post(`${BASE_URL}/auth/login`, {
    email,
    password,
  });
};
