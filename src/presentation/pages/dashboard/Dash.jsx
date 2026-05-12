import { Outlet } from "react-router-dom"
import "../../styles/dash.css"
import SideBar from "./SideBar"
import HeaderDash from "../../component/dash/templates/HeaderDash"

export default function Dash() {
    return (
        <div className="all-dash">
            <div className="header-dash">
                <HeaderDash />

            </div>

            <div className="body-dash">
                <div className="side-bar">
                    <SideBar />
                </div>
                <div className="content">
                    <Outlet />
                </div>
            </div>

        </div>
    )
}