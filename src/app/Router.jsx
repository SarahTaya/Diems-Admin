import { Route, Routes } from "react-router-dom"
import Login from "../presentation/pages/Auth/Login"
import ForgetPassword from "../presentation/pages/Auth/Forgetpassword"
import Otp from "../presentation/pages/Auth/Otp"
import ResetPassword from "../presentation/pages/Auth/ResetPassword"
import Request from "../presentation/pages/dashboard/Request.jsx"
import Dash from  "../presentation/pages/dashboard/dash.jsx"
import Companies from "../presentation/pages/dashboard/Companies.jsx"
import Halls from "../presentation/pages/dashboard/Halls.jsx"

import Tickets from "../presentation/pages/dashboard/Tickets.jsx"
import { ToastContainer } from "react-toastify"
import EventManagment from "../presentation/pages/dashboard/EventManagment.jsx"
import Statistics from "../presentation/pages/Statistics/statisticsPage/Statistics.jsx"
import ContentManagmet from "../presentation/pages/contentManagment/contentmanagmentPage/ContentManagment.jsx"
export default function AppRoutes(){
    return(
        <div>
            <ToastContainer/>
    <Routes>
       
        <Route path="/" element={<Login/>}/>
        <Route path="/forgetpass" element={<ForgetPassword/>}/>
        <Route path="/otp" element={<Otp/>}/>
        <Route path="/resetpass" element={<ResetPassword/>}/>
        <Route path="/dash" element={<Dash/>}>
         <Route index element={<Statistics />} />
          <Route path='requests' element={<Request/>}/>
         <Route path='companies' element={<Companies/>}/>
         <Route path='tickets' element={<Tickets/>}/>
         <Route path="halls" element={<Halls/>}/>
          <Route path='event' element={<EventManagment/>}/>
          <Route path="content" element={<ContentManagmet/>}/>
         </Route>
    </Routes>
    </div>
    );
}