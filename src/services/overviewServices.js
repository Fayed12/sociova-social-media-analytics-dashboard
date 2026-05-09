import axios from "axios";

export const fetchOverviewData = async () => {
    try {
        const [engagementRes, contentRes] = await Promise.all([
            axios.get("http://localhost:3000/engagementOverTime"),
            axios.get("http://localhost:3000/contentPerformance")
        ]);
        
        return {
            engagementData: engagementRes.data,
            contentData: contentRes.data
        };
    } catch (error) {
        console.error("Failed to fetch overview data:", error);
        throw error;
    }
};
