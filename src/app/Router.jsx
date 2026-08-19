import { Route, Routes } from "react-router-dom"
import Login from "../presentation/pages/Auth/Login"
import ForgetPassword from "../presentation/pages/Auth/Forgetpassword"
import Otp from "../presentation/pages/Auth/Otp"
import ResetPassword from "../presentation/pages/Auth/ResetPassword"
import Request from "../presentation/pages/dashboard/Request.jsx"
import CompanyRequestDetails from "../presentation/pages/dashboard/CompanyRequestDetails.jsx"
import EventRequestDetails from "../presentation/pages/dashboard/EventRequestDetails.jsx"
import Dash from  "../presentation/pages/dashboard/dash.jsx"
import Companies from "../presentation/pages/dashboard/Companies.jsx"
import JoinedCompanyDetails from "../presentation/pages/dashboard/JoinedCompanyDetails.jsx"
import Halls from "../presentation/pages/dashboard/Halls.jsx"

import Tickets from "../presentation/pages/dashboard/Tickets.jsx"
import { ToastContainer } from "react-toastify"
import EventManagment from "../presentation/pages/dashboard/EventManagment.jsx"
import Statistics from "../presentation/pages/Statistics/statisticsPage/Statistics.jsx"
import ContentManagmet from "../presentation/pages/contentManagment/pages/ContentManagement.jsx"
import ManageSectors from "../presentation/pages/dashboard/ManageSectors.jsx"
import Notifications from "../presentation/pages/dashboard/Notifications.jsx"
import ActivityLogs from "../presentation/pages/dashboard/activityLogs/ActivityLogs.jsx"
import Backups from "../presentation/pages/dashboard/backups/Backups.jsx"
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
          <Route path='requests/company/:id' element={<CompanyRequestDetails/>}/>
          <Route path='requests/event/:id' element={<EventRequestDetails/>}/>
         <Route path='companies' element={<Companies/>}/>
         <Route path='companies/:id' element={<JoinedCompanyDetails/>}/>
         <Route path='tickets' element={<Tickets/>}/>
         <Route path="halls" element={<Halls/>}/>
          <Route path='event' element={<EventManagment/>}/>
          <Route path="content" element={<ContentManagmet/>}/>
          <Route path="sectors" element={<ManageSectors/>}/>
          <Route path="notifications" element={<Notifications/>}/>
          <Route path="activity-logs" element={<ActivityLogs/>}/>
          <Route path="backups" element={<Backups/>}/>
         </Route>
    </Routes>
    </div>
    );
}
