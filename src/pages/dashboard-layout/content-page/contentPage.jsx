// local
import styles from "./contentPage.module.css";

function ContentPage() {
    return (
        <section className={styles.contentPage}>
            <div className={styles.contentPageContent}>
                <h1 className={styles.contentPageTitle}>Content</h1>
                <p className={styles.contentPageDescription}>Content of your social media performance</p>
            </div>
        </section>
    );
}

export default ContentPage;
