import axios from 'axios';

const API_URL = 'https://your-api-url.com/api'; // Replace with your actual API URL

export const authService = {
    register,
    login,
    logout,
    getCurrentUser,
    updateUser,
    deleteUser,
    blockUser,
    unblockUser,
};

async function register(email, password) {
    const response = await axios.post(`${API_URL}/register`, { email, password });
    return response.data;
}

async function login(email, password) {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    if (response.data.token) {
        localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
}

function logout() {
    localStorage.removeItem('user');
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('user'));
}

async function updateUser(userId, userData) {
    const response = await axios.put(`${API_URL}/users/${userId}`, userData);
    return response.data;
}

async function deleteUser(userId) {
    const response = await axios.delete(`${API_URL}/users/${userId}`);
    return response.data;
}

async function blockUser(userId, duration) {
    const response = await axios.post(`${API_URL}/users/${userId}/block`, { duration });
    return response.data;
}

async function unblockUser(userId) {
    const response = await axios.post(`${API_URL}/users/${userId}/unblock`);
    return response.data;
}