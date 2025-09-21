import axios from "axios";

// Only set to the project root
const api = axios.create({
  baseURL: "https://68cd95cada4697a7f306717a.mockapi.io/api/v1",
});

export default api;
