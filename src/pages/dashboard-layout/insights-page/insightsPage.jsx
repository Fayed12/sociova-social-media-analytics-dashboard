// local
import styles from "./insightsPage.module.css";

// react
import { useState, useEffect } from 'react';

// react icons
import {
    MdTrendingUp,
    MdWarningAmber,
    MdStarOutline,
    MdAutorenew,
    MdClose
} from "react-icons/md";

function InsightsPage() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                // Add artificial delay for the beautiful skeleton animation
                await new Promise(resolve => setTimeout(resolve, 1500));

                const insights = [
                    {
                        id: 1,
                        type: "recommendation",
                        category: "RECOMMENDATION",
                        title: "Increase Reels frequency",
                        description: "Short-form video content is currently outperforming static posts by 312% in your specific niche. Our models suggest increasing output to 3-4 Reels per week could yield a 45% lift in top-of-funnel reach within 14 days.",
                        badge: "High Impact"
                    },
                    {
                        id: 2,
                        type: "warning",
                        category: "WARNING",
                        title: "Engagement dipping on Mondays",
                        description: "The last 3 weeks show a consistent 18% drop in interaction rates for posts published before 12 PM EST on Mondays. Consider shifting heavy content to Tuesday."
                    },
                    {
                        id: 3,
                        type: "opportunity",
                        category: "OPPORTUNITY",
                        title: "Collaborate with Tech influencers",
                        description: "Audience overlap with the \"Software Engineering\" cluster has grown 12% this month. Engaging with micro-influencers in this space could unlock a new conversion channel."
                    }
                ]

                setData({ insights: insights });
                setLoading(false);
            } catch (error) {
                console.error("Failed to load insights data", error);
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading || !data) {
        return (
            <section className={styles.insightsPage}>
                <header className={`${styles.header} ${styles.animateBlock} ${styles.delay1}`}>
                    <div>
                        <div className={`skeleton`} style={{ width: '280px', height: '38px', borderRadius: '4px' }}></div>
                        <div className={`skeleton`} style={{ width: '350px', height: '20px', marginTop: '12px', borderRadius: '4px' }}></div>
                    </div>
                </header>

                <div className={styles.insightsGrid}>
                    <div className={`${styles.insightCard} skeleton ${styles.animateBlock} ${styles.delay2}`} style={{ minHeight: '280px' }}></div>
                    <div className={`${styles.insightCard} skeleton ${styles.animateBlock} ${styles.delay3}`} style={{ minHeight: '280px' }}></div>

                    <div className={`${styles.insightCard} skeleton ${styles.animateBlock} ${styles.delay4}`} style={{ minHeight: '240px' }}></div>
                    <div className={`${styles.insightCard} skeleton ${styles.animateBlock} ${styles.delay5}`} style={{ minHeight: '240px' }}></div>
                </div>
            </section>
        );
    }

    const { insights } = data;

    return (
        <section className={styles.insightsPage}>
            <header className={`${styles.header} ${styles.animateBlock} ${styles.delay1}`}>
                <div>
                    <h1 className={styles.title}>Smart Insights</h1>
                    <p className={styles.description}>AI-driven synthesis of your social performance.</p>
                </div>
            </header>

            <div className={styles.insightsGrid}>
                {/* Recommendation Card */}
                <div className={`${styles.insightCard} ${styles.animateBlock} ${styles.delay2}`}>
                    <div className={styles.cardHeaderFlex}>
                        <div className={styles.headerLeft}>
                            <div className={`${styles.iconWrapper} ${styles.iconPrimary}`}>
                                <MdTrendingUp />
                            </div>
                            <div>
                                <p className={`${styles.category} ${styles.textPrimary}`}>{insights[0].category}</p>
                                <h3 className={styles.cardTitle}>{insights[0].title}</h3>
                            </div>
                        </div>
                        <span className={styles.badge}>{insights[0].badge}</span>
                    </div>
                    <p className={styles.cardBody}>{insights[0].description}</p>
                    <div className={styles.actionRow}>
                        <button className={`${styles.btn} ${styles.btnPrimary}`}>View Plan</button>
                        <button className={`${styles.btn} ${styles.btnOutline}`}>Dismiss</button>
                    </div>
                </div>

                {/* Warning Card */}
                <div className={`${styles.insightCard} ${styles.animateBlock} ${styles.delay3}`}>
                    <div className={styles.closeIconWrapper}>
                        <MdClose className={styles.closeIcon} />
                    </div>
                    <div className={styles.cardHeaderFlex}>
                        <div className={styles.headerLeft}>
                            <div className={`${styles.iconWrapper} ${styles.iconError}`}>
                                <MdWarningAmber />
                            </div>
                            <div>
                                <p className={`${styles.category} ${styles.textError}`}>{insights[1].category}</p>
                                <h3 className={styles.cardTitle}>{insights[1].title}</h3>
                            </div>
                        </div>
                    </div>
                    <p className={styles.cardBody}>{insights[1].description}</p>
                    <div className={styles.actionRowFull}>
                        <button className={`${styles.btn} ${styles.btnErrorOutline}`}>Analyze</button>
                    </div>
                </div>

                {/* Opportunity Card */}
                <div className={`${styles.insightCard} ${styles.animateBlock} ${styles.delay4}`}>
                    <div className={styles.cardHeaderFlex}>
                        <div className={styles.headerLeft}>
                            <div className={`${styles.iconWrapper} ${styles.iconWarning}`}>
                                <MdStarOutline />
                            </div>
                            <div>
                                <p className={`${styles.category} ${styles.textWarning}`}>{insights[2].category}</p>
                                <h3 className={styles.cardTitle}>{insights[2].title}</h3>
                            </div>
                        </div>
                    </div>
                    <p className={styles.cardBody}>{insights[2].description}</p>
                    <div className={styles.actionRow}>
                        <button className={`${styles.btn} ${styles.btnOutline}`}>Explore Matches</button>
                    </div>
                </div>

                {/* Processing State Card */}
                <div className={`${styles.insightCard} ${styles.processingCard} ${styles.animateBlock} ${styles.delay5}`}>
                    <div className={styles.processingContent}>
                        <MdAutorenew className={styles.spinningIcon} />
                        <p className={styles.processingText}>Generating more insights...</p>
                        <p className={styles.processingSubtext}>PROCESSING DATA</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default InsightsPage;