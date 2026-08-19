import { NavLink } from "react-router-dom"
import "../../styles/sidebar.css"
import dashboardIcon from "../../../image/dashboard.png";
import request from "../../../image/request.png";
import Companies from "../../../image/companies.png";
import tickets from "../../../image/tickets.png";
import halls from "../../../image/halls.png";
import seet from "../../../image/seet.png";
import warning from "../../../image/warning.png";
import content from "../../../image/content.png";
export default function SideBar({ onNavigate }){
    return(
        <div
          className="side-bar1"
          onClick={(event) => {
            if (event.target.closest("a")) onNavigate?.();
          }}
        >
        <div className="list-sidebar">
             <NavLink
          to="/dash"
         end
          className={({ isActive }) => (isActive ? " item-ee active" : "item-ee")}
        >
          <img src={dashboardIcon} alt="dashboard icon" className="side-icon" />
         Dashboard
        </NavLink>

        <NavLink
          to="/dash/requests"
         
          className={({ isActive }) => (isActive ? " item-ee active" : "item-ee")}
        >
           <img src={request} alt="dashboard icon" className="side-icon" />
         Requests
        </NavLink>

        <NavLink
          to="/dash/companies"
           
          className={({ isActive }) => (isActive ? "item-ee active" : "item-ee")}
        >
           <img src={Companies} alt="dashboard icon" className="side-icon" />
         Companies
         
        </NavLink>

         <NavLink
          to="/dash/tickets"
          
          className={({ isActive }) => (isActive ? " item-ee active" : "item-ee")}
        >
           <img src={tickets} alt="dashboard icon" className="side-icon" />
         Tickets
        </NavLink>

        <NavLink
          to="/dash/sectors"
          className={({ isActive }) => (isActive ? " item-ee active" : "item-ee")}
        >
           <img src={halls} alt="dashboard icon" className="side-icon" />
          Manage Sectors
        </NavLink>

         <NavLink
          to="/dash/halls"
          className={({ isActive }) => (isActive ? " item-ee active" : "item-ee")}
        >
           <img src={halls} alt="dashboard icon" className="side-icon" />
         Halls
        </NavLink>

        <NavLink
          to="/dash/event"
          className={({ isActive }) => (isActive ? " item-ee active" : "item-ee")}
        >
           <img src={halls} alt="dashboard icon" className="side-icon" />
         Event Managment
        </NavLink>

        <NavLink
          to="/dash/content"
          className={({ isActive }) => (isActive ? " item-ee active" : "item-ee")}
        >
           <img src={content} alt="dashboard icon" className="side-icon" />
         Content Managment
        </NavLink>
        </div>
        <div className="managment">

        <NavLink
          to="/dash/backups"
          className={({ isActive }) => (isActive ? " item-ee active" : "item-ee")}
        >
           <img src={seet} alt="backup icon" className="side-icon" />
          Backup
        </NavLink>


        <NavLink
          to="/dash/activity-logs"
          className={({ isActive }) => (isActive ? " item-ee active" : "item-ee")}
        >
           <img src={warning} alt="dashboard icon" className="side-icon" />
         Activity Log
        </NavLink>
        </div>
        </div>
    )
}
