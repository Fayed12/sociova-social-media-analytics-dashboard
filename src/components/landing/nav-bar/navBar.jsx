// local
import MainButton from "../../ui/button/MainButton";
import styles from "./navBar.module.css";
import useTheme from "../../../hooks/useTheme";

// react
import { useEffect, useState } from "react";

// react router
import { useNavigate } from "react-router";

// react icons
import { FiMenu, FiX } from "react-icons/fi";
import { MdDarkMode } from "react-icons/md";
import { CiLight } from "react-icons/ci";

function NavBar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navigate = useNavigate();

    const { themeValue, toggleTheme } = useTheme()

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        }
    }, [isMobileMenuOpen])
    return (
        <>
            <div className={`${styles.overlay} ${isMobileMenuOpen ? styles.overlayOpen : ""}`} onClick={() => setIsMobileMenuOpen(false)}></div>
            <nav className={styles.navBarContainer}>
                <div className={styles.navBar}>
                    <div className={styles.logo}>
                        <img src="/favIcon.png" alt="Sociova icon" className={styles.logoImg} />
                        <span className={styles.logoText}>Sociova</span>
                    </div>

                    <div className={`${styles.navLinks} ${isMobileMenuOpen ? styles.mobileOpen : ""}`}>
                        <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
                        <a href="#features" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
                        <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
                        <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
                        <a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
                        <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>

                        <div className={styles.mobileActions}>
                            <MainButton content="Get Started" action="primary" clickEvent={() => navigate("/login")} />
                        </div>
                    </div>

                    <div className={styles.desktopActions}>
                        <MainButton content={themeValue === "dark" ? <MdDarkMode size={24} /> : <CiLight size={24} />} action="ghost" clickEvent={() => toggleTheme()} />
                        <MainButton content="Get Started" action="primary" clickEvent={() => navigate("/login")} />
                    </div>


                    <div className={styles.actions}>
                        <MainButton content={themeValue === "dark" ? <MdDarkMode size={24} /> : <CiLight size={24} />} action="ghost" clickEvent={() => toggleTheme()} />
                        <MainButton content={<> {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}</>} action="ghost" clickEvent={() => toggleMobileMenu()} />
                    </div>
                </div>
            </nav>
        </>
    );
}

export default NavBar;