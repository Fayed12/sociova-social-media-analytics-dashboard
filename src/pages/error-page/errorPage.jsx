// local
import styles from "./errorPage.module.css";
import MainButton from "../../components/ui/button/MainButton";

// react router
import { useNavigate } from "react-router";

// react icons
import { FiHome, FiLifeBuoy, FiAlertTriangle, FiLink2 } from "react-icons/fi";

function ErrorPage() {
    const navigate = useNavigate();

    return (
        <div className={styles.pageContainer}>
            <div className={styles.visualContainer}>
                {/* Concentric Circles Background */}
                <div className={styles.circle1}></div>
                <div className={styles.circle2}></div>
                <div className={styles.circle3}></div>
                
                <div className={styles.iconContainer}>
                    <img src="/favIcon.png" alt="Sociova" className={styles.icon} />
                    <div className={styles.warningBadge}>
                        <FiAlertTriangle size={14} />
                    </div>
                </div>

                <div className={styles.errorPill}>
                    <FiLink2 size={12} />
                    <span>ERROR 404</span>
                </div>
            </div>

            <div className={styles.content}>
                <h1 className={styles.title}>Oops! Something went wrong.</h1>
                <p className={styles.subtitle}>
                    We couldn't find the page you're looking for. It may<br />
                    have been moved, deleted, or perhaps the URL is<br />
                    incorrect.
                </p>

                <div className={styles.actions}>
                    <MainButton 
                        content={
                            <>
                                <FiHome /> Return to Safety
                            </>
                        } 
                        action="primary" 
                        clickEvent={() => navigate("/")} 
                    />
                    <MainButton 
                        content={
                            <>
                                <FiLifeBuoy /> Contact Support
                            </>
                        } 
                        action="outline" 
                        clickEvent={() => document.getElementById("contact")?.scrollIntoView()}
                    />
                </div>

                <div className={styles.diagnostic}>
                    <span>Diagnostic Code:</span>
                    <span className={styles.diagnosticCode}>ERR_SCV_404_NULL</span>
                </div>
            </div>
        </div>
    );
}

export default ErrorPage;