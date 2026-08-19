import { useEffect, useState } from "react"
import { Outlet } from "react-router-dom"
import { FaBars, FaTimes } from "react-icons/fa"
import "../../styles/dash.css"
import SideBar from "./SideBar"
import HeaderDash from "../../component/dash/templates/HeaderDash"

export default function Dash() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    useEffect(() => {
        function closeSidebarOnEscape(event) {
            if (event.key === "Escape") setIsSidebarOpen(false)
        }

        window.addEventListener("keydown", closeSidebarOnEscape)
        return () => window.removeEventListener("keydown", closeSidebarOnEscape)
    }, [])

    return (
        <div className="all-dash">
            <div className="header-dash">
                <HeaderDash />

            </div>

            <div className="body-dash">
                <button
                    type="button"
                    className="mobile-menu-toggle"
                    onClick={() => setIsSidebarOpen((isOpen) => !isOpen)}
                    aria-label={isSidebarOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isSidebarOpen}
                    aria-controls="dashboard-sidebar"
                >
                    {isSidebarOpen ? <FaTimes /> : <FaBars />}
                </button>

                <button
                    type="button"
                    className={`sidebar-backdrop ${isSidebarOpen ? "show" : ""}`}
                    onClick={() => setIsSidebarOpen(false)}
                    aria-label="Close navigation menu"
                    tabIndex={isSidebarOpen ? 0 : -1}
                />

                <div
                    id="dashboard-sidebar"
                    className={`side-bar ${isSidebarOpen ? "open" : ""}`}
                >
                    <SideBar onNavigate={() => setIsSidebarOpen(false)} />
                </div>
                <div className="content">
                    <Outlet />
                </div>
            </div>

        </div>
    )
}
