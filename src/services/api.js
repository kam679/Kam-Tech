import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add auth token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    getMe: () => api.get('/auth/me')
};

// Services API
export const servicesAPI = {
    getAll: (params) => api.get('/services', { params }),
    getById: (id) => api.get(`/services/${id}`),
    getByCategory: (category) => api.get(`/services/category/${category}`)
};

// Bookings API
export const bookingsAPI = {
    create: (data) => api.post('/bookings', data),
    getUserBookings: (userId) => api.get(`/bookings/user/${userId}`),
    getById: (id) => api.get(`/bookings/${id}`),
    update: (id, data) => api.patch(`/bookings/${id}`, data),
    cancel: (id) => api.delete(`/bookings/${id}`)
};

// Payments API
export const paymentsAPI = {
    createIntent: (data) => api.post('/payments/create-intent', data),
    confirm: (data) => api.post('/payments/confirm', data),
    getByBooking: (bookingId) => api.get(`/payments/${bookingId}`)
};

// Chatbot API
export const chatbotAPI = {
    query: (data) => api.post('/chatbot/query', data),
    getSuggestions: () => api.get('/chatbot/suggestions'),
    clearSession: (sessionId) => api.delete(`/chatbot/session/${sessionId}`)
};

// Users API
export const usersAPI = {
    getProfile: () => api.get('/users/profile'),
    updateProfile: (data) => api.patch('/users/profile', data),
    uploadImage: (formData) => api.post('/users/profile/image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })
};

// Reviews API
export const reviewsAPI = {
    create: (data) => api.post('/reviews', data),
    getByService: (serviceId) => api.get(`/reviews/service/${serviceId}`)
};

// Messages API
export const messagesAPI = {
    getMessages: (chatRoomId, params) => api.get(`/messages/${chatRoomId}`, { params }),
    send: (data) => api.post('/messages', data),
    markAsRead: (id) => api.patch(`/messages/${id}/read`)
};

export default api;
