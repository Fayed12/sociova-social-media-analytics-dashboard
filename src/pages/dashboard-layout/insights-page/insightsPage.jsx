// local
import styles from "./insightsPage.module.css";

function InsightsPage() {
    return (
        <section className={styles.insightsPage}>
            <div className={styles.insightsPageContent}>
                <h1 className={styles.insightsPageTitle}>Insights</h1>
                <p className={styles.insightsPageDescription}>Insights of your social media performance</p>
            </div>
        </section>
    );
}

export default InsightsPage;