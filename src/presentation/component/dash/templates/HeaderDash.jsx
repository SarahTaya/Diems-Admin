import "../../../styles/dash.css"
import "../../../styles/Auth.css"
import logoo from "../../../../image/logoo.webp"
import { useEffect, useState } from "react";
import { FaRegUserCircle, FaChevronDown, FaMoon, FaSun } from "react-icons/fa";
import { LuBellRing } from "react-icons/lu";
import { Link, useLocation } from "react-router-dom";
import { getUnreadNotificationsCount } from "../../../../domain/notifications/NotificationsService";
import { subscribeToForegroundNotifications } from "../../../../infrastructure/firebase/notificationService";
export default function HeaderDash() {
    const location = useLocation();
    const [unreadCount, setUnreadCount] = useState(0);
    const isNotificationsPage = location.pathname === "/dash/notifications";
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "dark";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    useEffect(() => {
        let active = true;
        let unsubscribe = () => {};

        async function refreshUnreadCount() {
            try {
                const count = await getUnreadNotificationsCount();
                if (active) setUnreadCount(count);
            } catch (error) {
                console.error("Unread notifications count error:", error.response?.data || error);
            }
        }

        refreshUnreadCount();
        const handleNotificationsChanged = () => refreshUnreadCount();
        window.addEventListener("notifications:changed", handleNotificationsChanged);
        window.addEventListener("focus", handleNotificationsChanged);

        subscribeToForegroundNotifications(() => {
            window.dispatchEvent(new CustomEvent("notifications:changed"));
        }).then((cleanup) => { unsubscribe = cleanup; });

        return () => {
            active = false;
            unsubscribe();
            window.removeEventListener("notifications:changed", handleNotificationsChanged);
            window.removeEventListener("focus", handleNotificationsChanged);
        };
    }, []);

    function toggleTheme() {
        setTheme((currentTheme) =>
            currentTheme === "dark" ? "light" : "dark"
        );
    }

    return (
        < >
            <div className="up-title">
                <div className="header-left">

                    <img src={logoo} alt="panel logo" className="panel-logo" />

                    <div className="header-txt">
                        <h1>Damascus</h1>
                        <h5>international Fair -63</h5>
                    </div>

                </div>

                <div className="header-right">
                    <button
                        type="button"
                        className="theme-toggle-btn"
                        onClick={toggleTheme}
                        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                        title={theme === "dark" ? "Light mode" : "Dark mode"}
                    >
                        {theme === "dark" ? <FaSun /> : <FaMoon />}
                    </button>

                    <Link className="header-notification-link" to="/dash/notifications" aria-label={`${unreadCount} unread notifications`} title="Notifications">
                        <LuBellRing className="header-icon" />
                        {!isNotificationsPage && unreadCount > 0 && (
                            <span className="header-notification-badge">{unreadCount > 99 ? "99+" : unreadCount}</span>
                        )}
                    </Link>

                    < FaRegUserCircle className="header-icon" />
                    <span>Admin User</span>
                    <FaChevronDown className="header-icon small-icon" />

                </div>

            </div>
            <div className="line"></div>

        </>

    )
}
