// local
import styles from "./contentPage.module.css";
import { fetchContentData } from "../../../services/contentServices";
import ContentTable from "../../../components/dashboard/tables/ContentTable";

// react
import { useState, useEffect } from 'react';

// react icons
import {
    MdOutlineRemoveRedEye,
    MdTouchApp, 
    MdShare, 
    MdOutlineEmojiEvents,
    MdOutlineArrowUpward,
    MdOutlineArrowDownward
} from "react-icons/md";

function ContentPage() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                await new Promise(resolve => setTimeout(resolve, 1500)); 
                const result = await fetchContentData();
                setData(result);
                setLoading(false);
            } catch (error) {
                console.error("Failed to load content data", error);
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading || !data) {
        return (
            <section className={styles.contentPage}>
                <header className={`${styles.header} ${styles.animateBlock} ${styles.delay1}`}>
                    <div>
                        <div className={`skeleton`} style={{width: '320px', height: '38px', borderRadius: '4px'}}></div>
                        <div className={`skeleton`} style={{width: '450px', height: '20px', marginTop: '12px', borderRadius: '4px'}}></div>
                    </div>
                </header>
                
                <div className={styles.metricsGrid}>
                    {[1, 2, 3, 4].map(num => (
                        <div key={num} className={`${styles.metricCard} skeleton ${styles.animateBlock} ${styles.delay2}`} style={{height: '140px'}}></div>
                    ))}
                </div>

                <div className={`${styles.tableSection} skeleton ${styles.animateBlock} ${styles.delay3}`} style={{height: '500px'}}></div>
            </section>
        );
    }

    return (
        <section className={styles.contentPage}>
            <header className={`${styles.header} ${styles.animateBlock} ${styles.delay1}`}>
                <div>
                    <h1 className={styles.title}>Content Performance</h1>
                    <p className={styles.description}>Analyze the engagement and reach of your published assets.</p>
                </div>
            </header>

            <div className={styles.metricsGrid}>
                {/* Total Reach */}
                <div className={`${styles.metricCard} ${styles.animateBlock} ${styles.delay2}`}>
                    <div className={styles.metricHeader}>
                        <p className={styles.metricLabel}>Total Reach</p>
                        <div className={styles.iconWrapper} style={{ color: 'var(--color-primary)', backgroundColor: 'var(--color-surface-variant)' }}>
                            <MdOutlineRemoveRedEye />
                        </div>
                    </div>
                    <div className={styles.metricInfo}>
                        <h2 className={styles.metricValue}>{data.summary.totalReach}</h2>
                        <span className={styles.trendUp}>
                            <MdOutlineArrowUpward /> {data.summary.totalReachTrend} vs last period
                        </span>
                    </div>
                </div>

                {/* Avg Engagement Rate */}
                <div className={`${styles.metricCard} ${styles.animateBlock} ${styles.delay3}`}>
                    <div className={styles.metricHeader}>
                        <p className={styles.metricLabel}>Avg Engagement Rate</p>
                        <div className={styles.iconWrapper} style={{ color: 'var(--color-secondary)', backgroundColor: 'var(--color-surface-variant)' }}>
                            <MdTouchApp />
                        </div>
                    </div>
                    <div className={styles.metricInfo}>
                        <h2 className={styles.metricValue}>{data.summary.avgEngagementRate}</h2>
                        <span className={styles.trendUp}>
                            <MdOutlineArrowUpward /> {data.summary.avgEngagementRateTrend} vs last period
                        </span>
                    </div>
                </div>

                {/* Total Shares */}
                <div className={`${styles.metricCard} ${styles.animateBlock} ${styles.delay4}`}>
                    <div className={styles.metricHeader}>
                        <p className={styles.metricLabel}>Total Shares</p>
                        <div className={styles.iconWrapper} style={{ color: 'var(--color-tertiary)', backgroundColor: 'var(--color-surface-variant)' }}>
                            <MdShare />
                        </div>
                    </div>
                    <div className={styles.metricInfo}>
                        <h2 className={styles.metricValue}>{data.summary.totalShares}</h2>
                        <span className={styles.trendDown}>
                            <MdOutlineArrowDownward /> {data.summary.totalSharesTrend} vs last period
                        </span>
                    </div>
                </div>

                {/* Content ROI Score */}
                <div className={`${styles.metricCard} ${styles.animateBlock} ${styles.delay5}`}>
                    <div className={styles.metricHeader}>
                        <p className={styles.metricLabel}>Content ROI Score</p>
                        <div className={styles.iconWrapper} style={{ color: 'var(--color-warning)', backgroundColor: 'var(--color-surface-variant)' }}>
                            <MdOutlineEmojiEvents />
                        </div>
                    </div>
                    <div className={styles.metricInfo}>
                        <h2 className={styles.metricValue}>{data.summary.contentRoiScore}</h2>
                        <span className={styles.trendUp}>
                            <MdOutlineArrowUpward /> {data.summary.contentRoiScoreTrend}
                        </span>
                    </div>
                </div>
            </div>

            <div className={`${styles.tableSection} ${styles.animateBlock} ${styles.delay6}`}>
                <h3 className={styles.sectionTitle}>Recent Assets</h3>
                <ContentTable data={data.tableData} />
            </div>
        </section>
    );
}

export default ContentPage;
