// local
import styles from "./loadingPage.module.css";

function LoadingPage() {
    return (
        <div className={styles.pageContainer}>
            {/* Background Chart Elements */}
            <div className={styles.chartBackground}>
                <div className={`${styles.bar} ${styles.bar1}`}></div>
                <div className={`${styles.bar} ${styles.bar2}`}></div>
                <div className={`${styles.bar} ${styles.bar3}`}></div>
                <div className={`${styles.bar} ${styles.bar4}`}></div>
                <div className={`${styles.bar} ${styles.bar5}`}></div>
                <div className={styles.circle}></div>
            </div>

            <div className={styles.content}>
                <div className={styles.iconContainer}>
                    <img src="/favIcon.png" alt="Sociova" className={styles.icon} />
                </div>
                <h2 className={styles.title}>Sociova</h2>
                <p className={styles.subtitle}>Fetching your latest insights...</p>
            </div>
        </div>
    );
}

export default LoadingPage;