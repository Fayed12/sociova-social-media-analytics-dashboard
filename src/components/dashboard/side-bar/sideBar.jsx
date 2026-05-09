// local
import styles from "./sideBar.module.css";
import MainButton from "../../ui/button/MainButton"
import useUserDetails from "../../../hooks/useUserDetails";

// react router
import { NavLink, useNavigate } from "react-router";

// react toastify
import { toast } from "react-toastify";

// react icons
import {
    MdSpaceDashboard,
    MdOutlineAnalytics,
    MdOutlineArticle,
    MdOutlinePeople,
    MdOutlineLightbulb,
    MdOutlineLogout,
    MdClose
} from "react-icons/md";

// react
import { useState } from "react";

function SideBar({ isOpen, setIsOpen, isMobile }) {
    const navigate = useNavigate();
    const { userDetails, setUserDetails } = useUserDetails();

    const [loadingLogout, setLoadingLogout] = useState(false);

    const navLinks = [
        { path: "/dashboard/overview", name: "Overview", icon: <MdSpaceDashboard /> },
        { path: "/dashboard/analytics", name: "Analytics", icon: <MdOutlineAnalytics /> },
        { path: "/dashboard/content", name: "Content", icon: <MdOutlineArticle /> },
        { path: "/dashboard/audience", name: "Audience", icon: <MdOutlinePeople /> },
        { path: "/dashboard/insights", name: "Insights", icon: <MdOutlineLightbulb /> },
    ];

    // handle logout
    const handleLogout = () => {
        const loadingToastId = toast.loading("Logging out...");
        const user = JSON.parse(localStorage.getItem("userDetails"));

        setLoadingLogout(true);

        if (user && userDetails) {
            setTimeout(() => {
                localStorage.removeItem("userDetails");
                setUserDetails(null);
                navigate("/");
                setLoadingLogout(false);
                toast.update(loadingToastId, { render: "Logged out successfully", type: "success", isLoading: false, autoClose: 1000 });
            }, 1200);
        } else if (userDetails) {
            setTimeout(() => {
                setUserDetails(null);
                navigate("/");
                setLoadingLogout(false);
                toast.update(loadingToastId, { render: "Logged out successfully", type: "success", isLoading: false, autoClose: 1000 });
            }, 1200);
        } else {
            navigate("/");
            setLoadingLogout(false);
            toast.update(loadingToastId, { render: "You are not logged in", type: "error", isLoading: false, autoClose: 1000 });
        }
    }

    return (
        <>
            <div className={`${styles.overlay} ${isOpen && isMobile ? styles.show : styles.hidden}`} onClick={() => setIsOpen(false)}></div>
            <aside className={`${styles.sideBar} ${isOpen ? styles.open : styles.closed}`}>
                <div className={styles.logoContainer}>
                    <div className={styles.logo}>
                        <div className={styles.logoIcon}>
                            <img src="/favIcon.png" alt="logo icon" />
                        </div>
                        <span className={styles.logoText}>Sociova</span>
                    </div>
                    {isMobile && (
                        <button className={styles.closeButton} onClick={() => setIsOpen(false)}>
                            <MdClose />
                        </button>
                    )}
                </div>

                <nav className={styles.navContainer}>
                    <ul className={styles.navList}>
                        {navLinks.map((link) => (
                            <li key={link.name} className={styles.navItem}>
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) =>
                                        isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                                    }
                                    onClick={() => isMobile && setIsOpen(false)}
                                >
                                    <span className={styles.icon}>{link.icon}</span>
                                    <span className={styles.linkText}>{link.name}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className={styles.logoutContainer}>
                    <MainButton
                        title="logout"
                        content={
                            <>
                                <span className={styles.icon}><MdOutlineLogout /></span>
                                <span className={styles.linkText}>Logout</span>
                            </>
                        }
                        type="button"
                        clickEvent={() => handleLogout()}
                        isDisabled={loadingLogout}
                    />
                </div>
            </aside>
        </>
    );
}

export default SideBar;