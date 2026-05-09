import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

export const fetchAnalyticsData = async () => {
    try {
        const [analyticsRes, engagementRes, platformRes] = await Promise.all([
            axios.get(`${API_BASE_URL}/analytics`),
            axios.get(`${API_BASE_URL}/engagementOverTime`),
            axios.get(`${API_BASE_URL}/platformEngagement`)
        ]);

        const contentTypeData = [
            { name: 'Video', value: 85, fill: '#4d8eff' },
            { name: 'Image', value: 45, fill: '#3131c0' },
            { name: 'Carousel', value: 65, fill: '#df7412' }
        ];

        return {
            summary: analyticsRes.data,
            engagementData: engagementRes.data,
            platformData: platformRes.data,
            contentTypeData
        };
    } catch (error) {
        console.error("Failed to fetch analytics data:", error);
        throw error;
    }
};
