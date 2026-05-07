import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import styles from "./offlinePage.module.css";
import MainButton from "../../components/ui/button/MainButton";
import { FiWifiOff, FiRefreshCcw, FiAlertCircle } from "react-icons/fi";

function OfflinePage() {
    const navigate = useNavigate();
    const [isRetrying, setIsRetrying] = useState(false);

    // Auto-redirect if online status changes
    useEffect(() => {
        const handleOnline = () => {
            navigate("/");
        };

        window.addEventListener("online", handleOnline);
        return () => window.removeEventListener("online", handleOnline);
    }, [navigate]);

    const handleRetry = () => {
        setIsRetrying(true);
        setTimeout(() => {
            if (navigator.onLine) {
                navigate("/");
            } else {
                setIsRetrying(false);
            }
        }, 1500);
    };

    return (
        <div className={styles.pageContainer}>
            <div className={styles.visualContainer}>
                {/* Radar/Pulse Background */}
                <div className={`${styles.pulse} ${styles.pulse1}`}></div>
                <div className={`${styles.pulse} ${styles.pulse2}`}></div>
                <div className={`${styles.pulse} ${styles.pulse3}`}></div>
                
                <div className={styles.iconContainer}>
                    <FiWifiOff size={40} className={styles.icon} />
                    <div className={styles.warningBadge}>
                        <FiAlertCircle size={14} />
                    </div>
                </div>

                <div className={styles.statusPill}>
                    <div className={styles.redDot}></div>
                    <span>NO CONNECTION</span>
                </div>
            </div>

            <div className={styles.content}>
                <h1 className={styles.title}>You're Offline</h1>
                <p className={styles.subtitle}>
                    It seems you've lost your internet connection.<br />
                    Please check your network and try again. We'll automatically<br />
                    reconnect you when the network is back.
                </p>

                <div className={styles.actions}>
                    <MainButton 
                        content={
                            <>
                                <FiRefreshCcw className={isRetrying ? styles.spin : ""} /> {isRetrying ? "Checking..." : "Try Again"}
                            </>
                        } 
                        action="primary" 
                        clickEvent={handleRetry} 
                        isDisabled={isRetrying}
                    />
                </div>
            </div>
        </div>
    );
}

export default OfflinePage;