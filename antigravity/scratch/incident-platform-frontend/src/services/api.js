import axios from 'axios';

// Use environment variable or default to relative path (proxy)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const createIncident = async (incidentData) => {
    try {
        const response = await api.post('/incidents', incidentData);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const getIncidents = async () => {
    try {
        const response = await api.get('/incidents');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const upvoteIncident = async (id) => {
    try {
        const response = await api.post(`/incidents/${id}/upvote`);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const updateIncidentStatus = async (id, status) => {
    try {
        const response = await api.put(`/incidents/${id}/status`, { status });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export default api;
