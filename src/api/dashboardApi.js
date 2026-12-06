import axios from 'axios';
import {ENDPOINTS} from "../config/endpoints.js";


export async function getDashboard(babyId) {
    try {
        const response = await axios.get(ENDPOINTS.dashboard(babyId));
        return response.data;
    } catch (error) {
        throw new Response("Baby Not Found", { status: 404 });
    }

}

export default getDashboard;
