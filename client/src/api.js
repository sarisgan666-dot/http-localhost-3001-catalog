import axios from "axios";

const API_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
});

// Add a request interceptor to inject the auth token
api.interceptors.request.use(
  (config) => {
    const storedUser = localStorage.getItem("asteria_user");
    if (storedUser) {
      const { token } = JSON.parse(storedUser);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const productAPI = {
  getAll: () => api.get("/products"),
  getByBarcode: (barcode) => api.get(`/products/barcode/${barcode}`),
  getByCategory: (category) => api.get(`/products/category/${category}`),
  create: (data) => api.post("/products", data, { headers: { "Content-Type": "multipart/form-data" } }),
  update: (id, data) => api.put(`/products/${id}`, data, { headers: { "Content-Type": "multipart/form-data" } }),
  delete: (id) => api.delete(`/products/${id}`),
};

export const reservationAPI = {
  getAll: () => api.get("/reservations"),
  create: (data) => api.post("/reservations", data),
  update: (id, data) => api.put(`/reservations/${id}`, data),
  delete: (id) => api.delete(`/reservations/${id}`),
};

export const contactAPI = {
  send: (data) => api.post("/contact", data),
};

export const tableAPI = {
  getAll: () => api.get("/tables"),
  updateStatus: (id, data) => api.put(`/tables/${id}`, data),
};

export const orderAPI = {
  create: (data) => api.post("/orders", data),
  getAll: () => api.get("/orders"),
  updateStatus: (id, data) => api.put(`/orders/${id}`, data),
};

export const userAPI = {
  getAllWaiters: () => api.get("/users"),
  createWaiter: (data) => api.post("/users", data),
};

export const settingsAPI = {
  get: () => api.get("/settings"),
  update: (data) => api.put("/settings", data),
};

export const authAPI = {
  register: (data) => api.post("/users", data), // Reusing users route or create new auth register route if needed, wait actually auth signup doesn't exist, I need to use users.
};

export default api;
