// local
import styles from "./audiencePage.module.css";
import ActiveHoursChart from "../../../components/dashboard/charts/ActiveHoursChart";
import TopRegionsList from "../../../components/dashboard/charts/TopRegionsList";
import VelocityAreaChart from "../../../components/dashboard/charts/VelocityAreaChart";
import { fetchAudienceData } from "../../../services/audienceServices";

// react
import { useState, useEffect } from 'react';

// react icons
import { MdOutlinePublic, MdMoreHoriz } from "react-icons/md";

function AudiencePage() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeVelocityMetric, setActiveVelocityMetric] = useState('views');

    useEffect(() => {
        const loadData = async () => {
            try {
                await new Promise(resolve => setTimeout(resolve, 1500)); 
                const result = await fetchAudienceData();
                setData(result);
                setLoading(false);
            } catch (error) {
                console.error("Failed to load audience data", error);
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading || !data) {
        return (
            <section className={styles.audiencePage}>
                <header className={`${styles.header} ${styles.animateBlock} ${styles.delay1}`}>
                    <div>
                        <div className={`skeleton`} style={{width: '320px', height: '38px', borderRadius: '4px'}}></div>
                        <div className={`skeleton`} style={{width: '450px', height: '20px', marginTop: '12px', borderRadius: '4px'}}></div>
                    </div>
                </header>
                
                <div className={styles.topGrid}>
                    <div className={`${styles.card} skeleton ${styles.animateBlock} ${styles.delay2}`} style={{minHeight: '380px'}}></div>
                    <div className={`${styles.card} skeleton ${styles.animateBlock} ${styles.delay3}`} style={{minHeight: '380px'}}></div>
                </div>

                <div className={`${styles.card} skeleton ${styles.animateBlock} ${styles.delay4}`} style={{minHeight: '400px'}}></div>
            </section>
        );
    }

    return (
        <section className={styles.audiencePage}>
            <header className={`${styles.header} ${styles.animateBlock} ${styles.delay1}`}>
                <div>
                    <h1 className={styles.title}>Audience Intelligence</h1>
                    <p className={styles.description}>Real-time analysis of follower demographics and behavioral patterns.</p>
                </div>
            </header>

            <div className={styles.topGrid}>
                {/* Active Hours Pattern */}
                <div className={`${styles.card} ${styles.animateBlock} ${styles.delay2}`}>
                    <div className={styles.cardHeaderFlex}>
                        <div>
                            <h3 className={styles.cardTitle}>Active Hours Pattern</h3>
                            <p className={styles.cardSubtitle}>Optimal posting times based on follower activity.</p>
                        </div>
                        <button className={styles.iconButton}>
                            <MdMoreHoriz />
                        </button>
                    </div>
                    <ActiveHoursChart data={data.activeHours} />
                </div>

                {/* Top Regions */}
                <div className={`${styles.card} ${styles.animateBlock} ${styles.delay3}`}>
                    <div className={styles.cardHeaderFlex}>
                        <h3 className={styles.cardTitle}>Top Regions</h3>
                        <MdOutlinePublic className={styles.globeIcon} />
                    </div>
                    <TopRegionsList data={data.topRegions} />
                </div>
            </div>

            {/* Engagement Velocity */}
            <div className={`${styles.card} ${styles.animateBlock} ${styles.delay4}`}>
                <div className={styles.cardHeaderFlex}>
                    <div>
                        <h3 className={styles.cardTitle}>Engagement Velocity</h3>
                        <p className={styles.cardSubtitle}>Interaction rates over the last 24 hours.</p>
                    </div>
                    <div className={styles.toggleGroup}>
                        <button 
                            className={`${styles.toggleBtn} ${activeVelocityMetric === 'views' ? styles.active : ''}`}
                            onClick={() => setActiveVelocityMetric('views')}
                        >
                            Views
                        </button>
                        <button 
                            className={`${styles.toggleBtn} ${activeVelocityMetric === 'interactions' ? styles.active : ''}`}
                            onClick={() => setActiveVelocityMetric('interactions')}
                        >
                            Interactions
                        </button>
                    </div>
                </div>
                <div className={styles.chartWrapper}>
                    <VelocityAreaChart data={data.engagementVelocity} activeMetric={activeVelocityMetric} />
                </div>
            </div>
        </section>
    );
}

export default AudiencePage;