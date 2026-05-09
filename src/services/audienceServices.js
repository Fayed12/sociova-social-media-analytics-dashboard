import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

export const fetchAudienceData = async () => {
    try {
        const [activeHoursRes, topRegionsRes, velocityRes] = await Promise.all([
            axios.get(`${API_BASE_URL}/activeHours`),
            axios.get(`${API_BASE_URL}/topRegions`),
            axios.get(`${API_BASE_URL}/engagementVelocity`)
        ]);

        return {
            activeHours: activeHoursRes.data,
            topRegions: topRegionsRes.data,
            engagementVelocity: velocityRes.data
        };
    } catch (error) {
        console.error("Failed to fetch audience data:", error);
        throw error;
    }
};
