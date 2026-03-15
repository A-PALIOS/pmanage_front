import { useEffect, useState } from 'react'
import Login from "./components/login.jsx"
import Users from "./pages/user_pages/users.jsx"
import AddUser from "./pages/user_pages/add_user.jsx"
import EditUser from "./pages/user_pages/edit_user.jsx"
import Dashboard from "./pages/dashboard.jsx"
import Customers from './pages/customer_pages/customers.jsx'
import AddCustomer from './pages/customer_pages/add_customer.jsx'
import EditCustomer from './pages/customer_pages/edit_customer.jsx'
import Projects from './pages/project_pages/projects.jsx'
import AddProject from './pages/project_pages/add_project.jsx'
import EditProject from './pages/project_pages/edit_projects.jsx'
import Tasks from './pages/task_pages/tasks.jsx'
import AddTask from './pages/task_pages/add_task.jsx'
import EditTask from './pages/task_pages/edit_task.jsx'
import Teams from './pages/team_pages/teams.jsx'
import AddTeam from './pages/team_pages/add_team.jsx'
import EditTeam from './pages/team_pages/edit_team.jsx'
import Timesheets from './pages/timesheet_pages/timesheets.jsx'
import AddTimesheets from './pages/timesheet_pages/add_timesheet.jsx'
import EditTimesheets from './pages/timesheet_pages/edit_timesheet.jsx'
import WeeklyReports from './pages/weekly_reports.jsx'
import Statistics from './pages/statistic_pages/statistics.jsx'
import WeeklyUserStatistics from './pages/statistic_pages/weekly_user_statistics.jsx'
import MonthlyUserStatistics from './pages/statistic_pages/monthly_user_statistics.jsx'
import YearlyUserStatistics from './pages/statistic_pages/yearly_user_statistics.jsx'
import WeeklyStatistics from './pages/statistic_pages/weekly_statistics.jsx'
import MonthlyStatistics from './pages/statistic_pages/monthly_statistics.jsx'
import YearlyStatistics from './pages/statistic_pages/yearly_statistics.jsx'
import ProjectDetails from './pages/statistic_pages/project_details.jsx'

import { BrowserRouter,Routes,Route } from 'react-router-dom'
import { PrimeReactProvider } from 'primereact/api'
import 'primereact/resources/primereact.min.css'; // Required for components
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css'; 
import { useSelector,useDispatch } from 'react-redux'
// import ProtectedRoute from './components/protected_route.jsx'
import { ProtectedRoute,ProtectedRouteV2,ProtectedRouteV3 } from './components/protected_route.jsx'
import Navbar from './components/navbar.jsx'
import { PrimeReactContext } from 'primereact/api'
import { useContext } from 'react'
import CheckCon from './components/CheckConn.jsx'
import RulesPage from './pages/rules_page.jsx'


// 📌 Light Themes
// import "primereact/resources/themes/bootstrap4-light-blue/theme.css";
// import "primereact/resources/themes/bootstrap4-light-purple/theme.css";
// import "primereact/resources/themes/md-light-indigo/theme.css";
// import "primereact/resources/themes/md-light-deeppurple/theme.css";
// import "primereact/resources/themes/mdc-light-indigo/theme.css";
// import "primereact/resources/themes/mdc-light-deeppurple/theme.css";
// import "primereact/resources/themes/tailwind-light/theme.css";
// import "primereact/resources/themes/fluent-light/theme.css";
// import "primereact/resources/themes/lara-light-blue/theme.css";
// import "primereact/resources/themes/lara-light-indigo/theme.css";
// import "primereact/resources/themes/lara-light-purple/theme.css";
// import "primereact/resources/themes/lara-light-teal/theme.css";
// import "primereact/resources/themes/soho-light/theme.css";
// import "primereact/resources/themes/viva-light/theme.css";
// import "primereact/resources/themes/mira/theme.css";
// import "primereact/resources/themes/nano/theme.css";
// import "primereact/resources/themes/saga-blue/theme.css";
// import "primereact/resources/themes/saga-green/theme.css";
// import "primereact/resources/themes/saga-orange/theme.css";
// import "primereact/resources/themes/saga-purple/theme.css";

// 📌 Dark Themes
// import "primereact/resources/themes/bootstrap4-dark-blue/theme.css";
// import "primereact/resources/themes/bootstrap4-dark-purple/theme.css";
// import "primereact/resources/themes/md-dark-indigo/theme.css";
// import "primereact/resources/themes/md-dark-deeppurple/theme.css";
// import "primereact/resources/themes/mdc-dark-indigo/theme.css";
// import "primereact/resources/themes/mdc-dark-deeppurple/theme.css";
// import "primereact/resources/themes/lara-dark-blue/theme.css";
// import "primereact/resources/themes/lara-dark-indigo/theme.css";
// import "primereact/resources/themes/lara-dark-purple/theme.css";
// import "primereact/resources/themes/lara-dark-teal/theme.css";
// import "primereact/resources/themes/soho-dark/theme.css";
// import "primereact/resources/themes/viva-dark/theme.css";
// import "primereact/resources/themes/vela-blue/theme.css";
// import "primereact/resources/themes/vela-green/theme.css";
// import "primereact/resources/themes/vela-orange/theme.css";
// import "primereact/resources/themes/vela-purple/theme.css";
// import "primereact/resources/themes/arya-blue/theme.css";
// import "primereact/resources/themes/arya-green/theme.css";
// import "primereact/resources/themes/arya-orange/theme.css";
// import "primereact/resources/themes/arya-purple/theme.css";






function App() {
  const value={
    ripple:true,
  };

  const { user } = useSelector((state) => state.auth);

  const [currentTheme, setCurrentTheme] = useState("lara-dark-blue");

  useEffect(()=>{
  if(user){
    if(user.role==="admin"){
      setCurrentTheme("lara-dark-teal")
    }
    if(user.role==="manager"){
      setCurrentTheme("lara-dark-amber")
    }
  }else{
    setCurrentTheme("lara-dark-blue")

  }
    
  },[user])

  // Using useContext to get the changeTheme function

  // switch (user.role) {
  //   case "admin":
  //     setCurrentTheme("lara-dark-teal")
  //     break;
  //   case "manager":
  //     setCurrentTheme("lara-dark-purple")
  //     break;
  //   default:
  //     setCurrentTheme("lara-dark-blue")
  //     break;
  // }
  // changeTheme(currentTheme, newTheme, "theme-css", () => setCurrentTheme(newTheme));
  

  return (
    <>
      
      <link id="theme-link" rel="stylesheet" href={`/${currentTheme}/theme.css`}/>
      <div>
        <PrimeReactProvider value={value}>
          <BrowserRouter>
          {/* <CheckCon> */}
            <Routes>
              <Route path="/" element={<Login/>} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/report" element={<ProtectedRouteV3><WeeklyReports /></ProtectedRouteV3>} />

              <Route path="/statistics" element={<ProtectedRouteV3><Statistics /></ProtectedRouteV3>} />
              <Route path="/statistics/user/week/:id" element={<ProtectedRouteV3><WeeklyUserStatistics /></ProtectedRouteV3>} />
              <Route path="/statistics/user/month/:id" element={<ProtectedRouteV3><MonthlyUserStatistics /></ProtectedRouteV3>} />
              <Route path="/statistics/user/year/:id" element={<ProtectedRouteV3><YearlyUserStatistics /></ProtectedRouteV3>} />
              <Route path="/statistics/all/week/" element={<ProtectedRouteV3><WeeklyStatistics /></ProtectedRouteV3>} />
              <Route path="/statistics/all/month/" element={<ProtectedRouteV3><MonthlyStatistics /></ProtectedRouteV3>} />
              <Route path="/statistics/all/year/" element={<ProtectedRouteV3><YearlyStatistics /></ProtectedRouteV3>} />
              <Route path="/statistics/projectDetails/" element={<ProtectedRouteV3><ProjectDetails /></ProtectedRouteV3>} />


              <Route path="/users" element={<ProtectedRoute requiredRole="admin"><Users/></ProtectedRoute>} />
              <Route path="/users/add" element={<ProtectedRoute requiredRole="admin"><AddUser/></ProtectedRoute>}></Route>

              <Route path="/users/edit/:id" element={<ProtectedRouteV2 requiredRole="user" allowOwnProfile={true}><EditUser/></ProtectedRouteV2>}></Route>

              <Route path="/customers" element={<ProtectedRoute requiredRole="manager"><Customers/></ProtectedRoute>}></Route>
              <Route path="/customers/add" element={<ProtectedRoute requiredRole="manager"><AddCustomer/> </ProtectedRoute>}></Route>
              <Route path="/customers/edit/:id" element={<ProtectedRoute requiredRole="manager"><EditCustomer/></ProtectedRoute>}></Route>

              <Route path="/projects" element={<ProtectedRoute requiredRole="manager"><Projects/></ProtectedRoute>}></Route>
              <Route path="/projects/add" element={<ProtectedRoute requiredRole="manager"><AddProject/> </ProtectedRoute>}></Route>
              <Route path="/projects/edit/:id" element={<ProtectedRoute requiredRole="manager"><EditProject/></ProtectedRoute>}></Route>

              <Route path="/tasks" element={<ProtectedRoute requiredRole="manager"><Tasks/></ProtectedRoute>}></Route>
              <Route path="/tasks/add" element={<ProtectedRoute requiredRole="manager"><AddTask/> </ProtectedRoute>}></Route>
              <Route path="/tasks/edit/:id" element={<ProtectedRoute requiredRole="manager"><EditTask/></ProtectedRoute>}></Route>
              
              <Route path="/teams" element={<ProtectedRoute requiredRole="manager"><Teams/></ProtectedRoute>}></Route>
              <Route path="/teams/add" element={<ProtectedRoute requiredRole="manager"><AddTeam/> </ProtectedRoute>}></Route>
              <Route path="/teams/edit/:id" element={<ProtectedRoute requiredRole="manager"><EditTeam/></ProtectedRoute>}></Route>
              
              <Route path="/timesheets" element={<ProtectedRoute requiredRole="manager"><Timesheets/></ProtectedRoute>}></Route>
              <Route path="/timesheets/add" element={<ProtectedRoute requiredRole="manager"><AddTimesheets/> </ProtectedRoute>}></Route>
              <Route path="/timesheets/edit/:id" element={<ProtectedRoute requiredRole="manager"><EditTimesheets/></ProtectedRoute>}></Route>
              
              <Route path="/rules" element={<ProtectedRoute requiredRole="admin"><RulesPage/></ProtectedRoute>}></Route>


            </Routes>
          {/* </CheckCon> */}
          </BrowserRouter>
        </PrimeReactProvider>
      </div>
    </>
  )
}

export default App
