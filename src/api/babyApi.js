import axios from 'axios';
import { ENDPOINTS } from "../config/endpoints.js"

export async function getBaby(babyId) {
    try {
        const response = await axios.get(ENDPOINTS.baby(babyId));
        return response.data;
    } catch (error) {
        if (error.response?.status === 404) {
            return null;
        }
        throw error;
    }
}

export default getBaby;
