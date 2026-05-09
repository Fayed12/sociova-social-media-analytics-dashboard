// local
import { useState, useEffect } from "react";
import styles from "./mainDashboard.module.css";
import SideBar from "../components/dashboard/side-bar/sideBar";
import Header from "../components/dashboard/header/header";
import DashboardFooter from "../components/dashboard/dashboard-footer/dashboardFooter";

// react router
import { Outlet } from "react-router";

function MainDashboard() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 1024) {
                setIsSidebarOpen(false);
                setIsMobile(true);
            } else {
                setIsSidebarOpen(true);
                setIsMobile(false);
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        <div className={styles.dashboardContainer}>
            <SideBar 
                isOpen={isSidebarOpen} 
                setIsOpen={setIsSidebarOpen} 
                isMobile={isMobile} 
            />

            <div className={styles.mainWrapper}>
                <Header toggleSidebar={toggleSidebar} isMobile={isMobile} />
                <main className={styles.mainContent}>
                    <Outlet />
                </main>
                <DashboardFooter />
            </div>
        </div>
    );
}

export default MainDashboard;