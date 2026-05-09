// local
import styles from "./overviewPage.module.css";

function OverviewPage() {
    return (
        <section className={styles.overviewPage}>
            <div className={styles.overviewPageContent}>
                <h1 className={styles.overviewPageTitle}>Overview</h1>
                <p className={styles.overviewPageDescription}>Overview of your social media performance</p>
            </div>
        </section>
    );
}

export default OverviewPage;