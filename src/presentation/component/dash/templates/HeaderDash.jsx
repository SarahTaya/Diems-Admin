import "../../../styles/dash.css"
import "../../../styles/Auth.css"
import logoo from "../../../../image/logoo.webp"
import {  FaRegUserCircle, FaChevronDown } from "react-icons/fa";
import { LuBellRing } from "react-icons/lu";
export default function HeaderDash() {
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
                   
                        <LuBellRing className="header-icon" />
                   
                        < FaRegUserCircle className="header-icon" />
                        <span>Admin User</span>
                        <FaChevronDown className="header-icon small-icon" />
                    
                </div>
           
</div>
            <div className="line"></div>
 
        </>

    )
}