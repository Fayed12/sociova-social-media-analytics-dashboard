// local
import styles from "./header.module.css";
import useTheme from "../../../hooks/useTheme";
import useUserDetails from "../../../hooks/useUserDetails";
import useGetLocation from "../../../hooks/useGetLocation";

// react
import { useState, useRef, useEffect } from "react";

// react icons
import { MdMenu, MdOutlineLightMode, MdOutlineDarkMode, MdSearch } from "react-icons/md";

// MUI
import { Avatar } from "@mui/material";

function Header({ toggleSidebar, isMobile }) {
    const { themeValue, toggleTheme } = useTheme();
    const { userDetails } = useUserDetails() || {};
    const pageName = useGetLocation();
    
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Create a breadcrumb from location
    const breadcrumb = `/dashboard/${pageName?.toLowerCase()}`;

    return (
        <header className={styles.header}>
            <div className={styles.headerLeft}>
                {isMobile && (
                    <button className={styles.menuButton} onClick={toggleSidebar}>
                        <MdMenu />
                    </button>
                )}
                <span className={styles.breadcrumb}>{breadcrumb}</span>
            </div>

            <div className={styles.headerRight}>
                <div className={styles.searchContainer}>
                    <MdSearch className={styles.searchIcon} />
                    <input 
                        type="text" 
                        placeholder="Search..." 
                        className={styles.searchInput}
                    />
                </div>

                <button className={styles.themeToggle} onClick={toggleTheme}>
                    {themeValue === "dark" ? <MdOutlineLightMode /> : <MdOutlineDarkMode />}
                </button>

                <div className={styles.profileContainer} ref={profileRef}>
                    <Avatar 
                        alt={userDetails?.name || "User"} 
                        src={userDetails?.avatar || ""} 
                        className={styles.avatar}
                        sx={{ width: 36, height: 36 }}
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                    />
                    
                    {isProfileOpen && (
                        <div className={styles.profileModal}>
                            <div className={styles.profileHeader}>
                                <Avatar 
                                    alt={userDetails?.name || "User"} 
                                    src={userDetails?.avatar || ""} 
                                    sx={{ width: 48, height: 48 }}
                                />
                                <div className={styles.profileInfo}>
                                    <h4 className={styles.profileName}>{userDetails?.name || "User Name"}</h4>
                                    <p className={styles.profileEmail}>{userDetails?.email || "user@example.com"}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Header;