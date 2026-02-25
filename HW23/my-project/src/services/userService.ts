import axios from "axios";
import { BASE_URL } from "../config/api.service";
export type User = {
  id: string;
  name: string;
  email: string;
};

const api = axios.create({
  baseURL: BASE_URL,
});

export const getUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};

export const createUser = async (user: { name: string; email: string }) => {
  const res = await api.post("/users", user);
  return res.data;
};
