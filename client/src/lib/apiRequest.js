import axios from "axios";

const apiRequest = axios.create({
  baseURL: "http://localhost:4500/api",
  withCredentials: true,
});

export default apiRequest;