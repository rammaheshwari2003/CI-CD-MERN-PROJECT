import axios from "axios";

const api = axios.create({
    baseURL: "https://ci-cd-mern-project.onrender.com/api"
});

export default api;