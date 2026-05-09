// local 
import styles from "./analyticsPage.module.css";

function AnalyticsPage() {
    return (
        <section className={styles.analyticsPage}>
            <div className={styles.analyticsPageContent}>
                <h1 className={styles.analyticsPageTitle}>Analytics</h1>
                <p className={styles.analyticsPageDescription}>Analytics of your social media performance</p>
            </div>
        </section>
    );
}

export default AnalyticsPage;