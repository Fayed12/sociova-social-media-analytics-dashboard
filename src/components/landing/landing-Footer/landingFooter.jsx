// local
import styles from "./landingFooter.module.css";

// react icons
import { FiLinkedin, FiGithub, FiInstagram } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

function LandingFooter() {
    return (
        <footer className={styles.footerSection}>
            <div className={styles.footerContainer}>
                <div className={styles.footerTop}>
                    <div className={styles.brandColumn}>
                        <div className={styles.logo}>
                            <img src="/favIcon.png" alt="Sociova" className={styles.logoImg} />
                            <span className={styles.logoText}>Sociova</span>
                        </div>
                        <p className={styles.brandDescription}>
                            Unlock the full potential of your social media with advanced analytics and AI-driven insights.
                        </p>
                        <div className={styles.socialLinks}>
                            <a href="#" aria-label="Twitter"><FaXTwitter size={20} /></a>
                            <a href="#" aria-label="LinkedIn"><FiLinkedin size={20} /></a>
                            <a href="#" aria-label="GitHub"><FiGithub size={20} /></a>
                            <a href="#" aria-label="Instagram"><FiInstagram size={20} /></a>
                        </div>
                    </div>

                    <div className={styles.linksColumn}>
                        <h4 className={styles.linkTitle}>Quick Links</h4>
                        <ul className={styles.linkList}>
                            <li><a href="#features">Features</a></li>
                            <li><a href="#pricing">Pricing</a></li>
                            <li><a href="#integrations">Integrations</a></li>
                        </ul>
                    </div>

                    <div className={styles.linksColumn}>
                        <h4 className={styles.linkTitle}>Company</h4>
                        <ul className={styles.linkList}>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#careers">Careers</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className={styles.linksColumn}>
                        <h4 className={styles.linkTitle}>Legal</h4>
                        <ul className={styles.linkList}>
                            <li><a href="#privacy">Privacy Policy</a></li>
                            <li><a href="#terms">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <p>&copy; {new Date().getFullYear()} 2026 SOCIOVA INC. ALL RIGHTS RESERVED. BY MOHAMED FAYED.</p>
                </div>
            </div>
        </footer>
    );
}

export default LandingFooter;