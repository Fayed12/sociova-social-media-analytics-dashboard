import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

export const fetchContentData = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/contentPerformance`);
        
        // Mock data for the top summary cards
        const summary = {
            totalReach: "2.4M",
            totalReachTrend: "12.5%",
            avgEngagementRate: "4.8%",
            avgEngagementRateTrend: "0.8%",
            totalShares: "124K",
            totalSharesTrend: "2.1%",
            contentRoiScore: "94/100",
            contentRoiScoreTrend: "Top 5% performer"
        };

        // Duplicate the data a few times so the table pagination has more than 1 page
        let expandedData = [];
        for (let i = 0; i < 14; i++) {
            response.data.forEach(item => {
                expandedData.push({ ...item, id: expandedData.length + 1 });
            });
        }

        return {
            summary,
            tableData: expandedData
        };
    } catch (error) {
        console.error("Failed to fetch content data:", error);
        throw error;
    }
};
