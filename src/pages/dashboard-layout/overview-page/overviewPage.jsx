// local
import styles from "./overviewPage.module.css";
import { fetchOverviewData } from "../../../services/overviewServices";
import EngagementChart from "../../../components/dashboard/charts/EngagementChart";

// react
import { useState, useEffect } from "react";

// react icons
import { 
    MdOutlineTrendingUp, 
    MdOutlinePeopleAlt, 
    MdOutlinePercent, 
    MdOutlineLayers,
    MdOutlineLightbulb,
    MdAccessTime,
    MdOutlineArrowUpward
} from "react-icons/md";

const baseData = {
    totalEngagement: "124k",
    totalEngagementTrend: "+12%",
    followersGrowth: "15k",
    followersGrowthTrend: "+8%",
    engagementRate: "4.2%",
    engagementRateTrend: "+0.5%",
    totalPosts: "84"
}

function OverviewPage() {
    const [engagementData, setEngagementData] = useState([]);
    const [contentData, setContentData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const { engagementData, contentData } = await fetchOverviewData();
                setEngagementData(engagementData);
                setContentData(contentData);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch data:", error);
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) return <div className={styles.loading}>Loading Overview...</div>;

    return (
        <section className={styles.overviewPage}>
            <header className={`${styles.header} ${styles.animateBlock} ${styles.delay1}`}>
                <div>
                    <h1 className={styles.title}>Overview</h1>
                    <p className={styles.description}>Your top-level performance metrics for today.</p>
                </div>
            </header>

            <div className={styles.metricsGrid}>
                <div className={`${styles.metricCard} ${styles.animateBlock} ${styles.delay2}`}>
                    <div className={styles.metricHeader}>
                        <div className={styles.iconWrapper} style={{ color: 'var(--color-primary)', backgroundColor: 'var(--color-surface-variant)' }}>
                            <MdOutlineTrendingUp />
                        </div>
                        <span className={styles.trendUp}>{baseData.totalEngagementTrend}</span>
                    </div>
                    <div className={styles.metricInfo}>
                        <p className={styles.metricTitle}>Total Engagement</p>
                        <h2 className={styles.metricValue}>{baseData.totalEngagement}</h2>
                    </div>
                </div>

                <div className={`${styles.metricCard} ${styles.animateBlock} ${styles.delay3}`}>
                    <div className={styles.metricHeader}>
                        <div className={styles.iconWrapper} style={{ color: 'var(--color-secondary)', backgroundColor: 'var(--color-surface-variant)' }}>
                            <MdOutlinePeopleAlt />
                        </div>
                        <span className={styles.trendUp}>{baseData.followersGrowthTrend}</span>
                    </div>
                    <div className={styles.metricInfo}>
                        <p className={styles.metricTitle}>Followers Growth</p>
                        <h2 className={styles.metricValue}>{baseData.followersGrowth}</h2>
                    </div>
                </div>

                <div className={`${styles.metricCard} ${styles.animateBlock} ${styles.delay4}`}>
                    <div className={styles.metricHeader}>
                        <div className={styles.iconWrapper} style={{ color: 'var(--color-tertiary)', backgroundColor: 'var(--color-surface-variant)' }}>
                            <MdOutlinePercent />
                        </div>
                        <span className={styles.trendUp}>{baseData.engagementRateTrend}</span>
                    </div>
                    <div className={styles.metricInfo}>
                        <p className={styles.metricTitle}>Avg Engagement Rate</p>
                        <h2 className={styles.metricValue}>{baseData.engagementRate}</h2>
                    </div>
                </div>

                <div className={`${styles.metricCard} ${styles.animateBlock} ${styles.delay5}`}>
                    <div className={styles.metricHeader}>
                        <div className={styles.iconWrapper} style={{ color: 'var(--color-warning)', backgroundColor: 'var(--color-surface-variant)' }}>
                            <MdOutlineLayers />
                        </div>
                        <span className={styles.trendNeutral}>Total</span>
                    </div>
                    <div className={styles.metricInfo}>
                        <p className={styles.metricTitle}>Total Posts</p>
                        <h2 className={styles.metricValue}>{baseData.totalPosts}</h2>
                    </div>
                </div>
            </div>

            <div className={styles.mainGrid}>
                <div className={`${styles.chartSection} ${styles.animateBlock} ${styles.delay6}`}>
                    <div className={styles.chartHeader}>
                        <h3 className={styles.chartTitle}>Engagement Over Time</h3>
                        <div className={styles.chartTabs}>
                            <button className={styles.tab}>1W</button>
                            <button className={`${styles.tab} ${styles.activeTab}`}>1M</button>
                            <button className={styles.tab}>1Y</button>
                        </div>
                    </div>
                    <div className={styles.chartContainer}>
                        <EngagementChart data={engagementData} />
                    </div>
                </div>

                <div className={styles.sidebar}>
                    <div className={`${styles.insightsCard} ${styles.animateBlock} ${styles.delay6}`}>
                        <div className={styles.insightsHeader}>
                            <MdOutlineLightbulb className={styles.insightsIcon} />
                            <h4 className={styles.insightsTitle}>QUICK INSIGHTS</h4>
                        </div>
                        <div className={styles.insightItem}>
                            <MdAccessTime className={styles.insightItemIcon} style={{ color: 'var(--color-primary)' }} />
                            <p>The optimal time to post for maximum reach is currently <span className={styles.highlight}>3 PM EST</span>.</p>
                        </div>
                        <div className={styles.insightItem}>
                            <MdOutlineTrendingUp className={styles.insightItemIcon} style={{ color: 'var(--color-trend-up)' }} />
                            <p>Video content engagement is up <span className={styles.highlightUp}>24%</span> this week.</p>
                        </div>
                    </div>

                    <div className={`${styles.topContentCard} ${styles.animateBlock} ${styles.delay7}`}>
                        <div className={styles.topContentHeader}>
                            <h4 className={styles.topContentTitle}>TOP CONTENT</h4>
                            <button className={styles.viewAllBtn}>View All</button>
                        </div>
                        <div className={styles.contentList}>
                            {contentData.slice(0, 3).map((item, index) => (
                                <div key={item.id} className={styles.contentItem}>
                                    <div 
                                        className={styles.contentThumbnail} 
                                        style={{ 
                                            backgroundColor: index === 0 ? '#6366f1' : index === 1 ? '#10b981' : '#f59e0b',
                                            backgroundImage: `url(${item.image})`,
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center'
                                        }} 
                                    />
                                    <div className={styles.contentDetails}>
                                        <h5 className={styles.contentName}>{item.title}</h5>
                                        <p className={styles.contentMeta}>
                                            {(item.likes / 1000).toFixed(1)}k Likes • {item.comments} Comments
                                        </p>
                                    </div>
                                    <MdOutlineArrowUpward className={styles.trendIcon} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default OverviewPage;