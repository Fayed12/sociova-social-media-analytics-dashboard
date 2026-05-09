// local
import styles from "./dashboardFooter.module.css";

function DashboardFooter() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerContent}>
                <p className={styles.copyright}>
                    2026 SOCIOVA INC. ALL RIGHTS RESERVED. BY MOHAMED FAYED.
                </p>
            </div>
        </footer>
    );
}

export default DashboardFooter;