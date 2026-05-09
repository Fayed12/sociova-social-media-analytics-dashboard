// local
import styles from "./audiencePage.module.css";

function AudiencePage() {
    return (
        <section className={styles.audiencePage}>
            <div className={styles.audiencePageContent}>
                <h1 className={styles.audiencePageTitle}>Audience</h1>
                <p className={styles.audiencePageDescription}>Audience of your social media performance</p>
            </div>
        </section>
    );
}

export default AudiencePage;