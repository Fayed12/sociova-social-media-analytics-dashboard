// local files
import styles from "./analyticsPage.module.css";
import { fetchAnalyticsData } from "../../../services/analyticsServices";
import AnalyticsEngagementChart from "../../../components/dashboard/charts/AnalyticsEngagementChart";
import ContentTypeBarChart from "../../../components/dashboard/charts/ContentTypeBarChart";
import PlatformDonutChart from "../../../components/dashboard/charts/PlatformDonutChart";

// react
import { useState, useEffect } from 'react';

// react-icons
import { MdOutlineArrowUpward, MdOutlineArrowDownward } from "react-icons/md";

function AnalyticsPage() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                // Add a small delay to showcase the beautiful skeleton animation as requested
                await new Promise(resolve => setTimeout(resolve, 1500)); 
                const result = await fetchAnalyticsData();
                setData(result);
                setLoading(false);
            } catch (error) {
                console.error("Failed to load analytics data", error);
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading || !data) {
        return (
            <section className={styles.analyticsPage}>
                <header className={`${styles.header} ${styles.animateBlock} ${styles.delay1}`}>
                    <div>
                        <div className={`skeleton`} style={{width: '200px', height: '38px', borderRadius: '4px'}}></div>
                        <div className={`skeleton`} style={{width: '300px', height: '20px', marginTop: '12px', borderRadius: '4px'}}></div>
                    </div>
                </header>
                <div className={styles.topGrid}>
                    <div className={`${styles.chartCard} skeleton ${styles.animateBlock} ${styles.delay2}`} style={{minHeight: '400px'}}></div>
                    <div className={styles.metricsColumn}>
                        <div className={`${styles.metricCard} skeleton ${styles.animateBlock} ${styles.delay3}`} style={{minHeight: '190px'}}></div>
                        <div className={`${styles.metricCard} skeleton ${styles.animateBlock} ${styles.delay4}`} style={{minHeight: '190px'}}></div>
                    </div>
                </div>
                <div className={styles.bottomGrid}>
                    <div className={`${styles.chartCard} skeleton ${styles.animateBlock} ${styles.delay5}`} style={{minHeight: '350px'}}></div>
                    <div className={`${styles.chartCard} skeleton ${styles.animateBlock} ${styles.delay6}`} style={{minHeight: '350px'}}></div>
                </div>
            </section>
        );
    }

    return (
        <section className={styles.analyticsPage}>
            <header className={`${styles.header} ${styles.animateBlock} ${styles.delay1}`}>
                <div>
                    <h1 className={styles.title}>Analytics</h1>
                    <p className={styles.description}>Track your engagement and performance metrics.</p>
                </div>
            </header>

            <div className={styles.topGrid}>
                <div className={`${styles.chartCard} ${styles.animateBlock} ${styles.delay2}`}>
                    <div className={styles.cardHeaderFlex}>
                        <div>
                            <h3 className={styles.cardTitle}>Engagement over time</h3>
                            <p className={styles.cardSubtitle}>Total interactions across all active platforms</p>
                        </div>
                        <div className={styles.legendBadge}>
                            <span className={styles.legendDot}></span>
                            Total Engagements
                        </div>
                    </div>
                    <div className={styles.chartWrapper}>
                        <AnalyticsEngagementChart data={data.engagementData} />
                    </div>
                </div>

                <div className={styles.metricsColumn}>
                    <div className={`${styles.metricCard} ${styles.animateBlock} ${styles.delay3}`}>
                        <p className={styles.metricLabel}>TOTAL IMPRESSIONS</p>
                        <h2 className={styles.metricValue}>
                            {data.summary.totalImpressions >= 1000000 
                                ? `${(data.summary.totalImpressions / 1000000).toFixed(1)}M` 
                                : data.summary.totalImpressions}
                        </h2>
                        <div className={styles.metricTrend}>
                            <span className={styles.trendUpBadge}>
                                <MdOutlineArrowUpward /> {data.summary.engagementGrowth}%
                            </span>
                            <span className={styles.trendText}>vs previous 30 days</span>
                        </div>
                    </div>

                    <div className={`${styles.metricCard} ${styles.animateBlock} ${styles.delay4}`}>
                        <p className={styles.metricLabel}>AVG. ENGAGEMENT RATE</p>
                        <h2 className={styles.metricValue}>{data.summary.engagementRate}%</h2>
                        <div className={styles.metricTrend}>
                            <span className={styles.trendDownBadge}>
                                <MdOutlineArrowDownward /> {data.summary.engagementDrop}%
                            </span>
                            <span className={styles.trendText}>vs previous 30 days</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.bottomGrid}>
                <div className={`${styles.chartCard} ${styles.animateBlock} ${styles.delay5}`}>
                    <h3 className={styles.cardTitle}>Performance by Content Type</h3>
                    <div className={styles.chartWrapperBottom}>
                        <ContentTypeBarChart data={data.contentTypeData} />
                    </div>
                </div>

                <div className={`${styles.chartCard} ${styles.animateBlock} ${styles.delay6}`}>
                    <h3 className={styles.cardTitle}>Engagement by Platform</h3>
                    <div className={styles.platformFlexWrapper}>
                        <div className={styles.donutWrapper}>
                            <PlatformDonutChart data={data.platformData} />
                            <div className={styles.donutCenterText}>
                                <span className={styles.donutCenterValue}>12k</span>
                                <span className={styles.donutCenterLabel}>TOTAL</span>
                            </div>
                        </div>
                        <div className={styles.platformLegend}>
                            {data.platformData.map((item, index) => (
                                <div key={index} className={styles.platformLegendItem}>
                                    <span className={styles.platformLegendDot} style={{backgroundColor: index === 0 ? 'var(--color-primary-container)' : index === 1 ? 'var(--color-tertiary-container)' : 'var(--color-secondary-container)'}}></span>
                                    <div>
                                        <p className={styles.platformName}>{item.platform}</p>
                                        <p className={styles.platformStats}>{item.percentage}% ({(item.count / 1000).toFixed(1)}k)</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AnalyticsPage;