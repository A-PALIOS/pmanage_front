import React ,{useEffect} from 'react'
import Layout from './Layout'
import ErrorBoundary from './../components/ErrorBoundary'
import Navbar from './../components/navbar'
import NewTimesheet from '../components/weekly_reports/newTimesheet'
import Assistant from '../components/weekly_reports/assistant'
import UserSelection from '../components/weekly_reports/userSelection'
import { useContext,createContext,useState } from 'react'
import { addDays, startOfWeek, format, subWeeks, addWeeks ,isToday} from "date-fns";
import axios from 'axios'
import apiBaseUrl from '../api_config'
import UuidContext from '../components/UuidContext'
import { useSelector } from 'react-redux'
import AdvancedAssistant from '../components/weekly_reports/advancedAssistant'

// export const UuidContext = createContext();
const WeeklyReports = () => {
    const [uuid, setUuid] = useState(null);
    const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
    const [allProjectTasks,setAllProjectTasks]=useState([])

    const {user} =useSelector((state)=>state.auth)

    useEffect(()=>{
        if(uuid){
            getAllProjectTasks();
        }
    },[uuid])

    ///GET PROJECTS USERS IS ASSIGNED (& FILTER THOSE WITH NO TASKS)
    const getAllProjectTasks = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/tasks`, {timeout: 5000});
            setAllProjectTasks(response.data);

            
        } catch (error) {
            console.log("Custom error message: Failed to fetch project-tasks");

            if (error.response && error.response.status === 403) {
                console.log("You are not authorized to view this resource.");
                alert("Access denied! Please contact an administrator.");
            } else {
                console.log("An error occurred:", error.message);
            }
        }
    }
  return (
    <>
      <Navbar />
      <UuidContext.Provider
        value={{ uuid, setUuid, currentWeek, setCurrentWeek, allProjectTasks }}
      >
        <Layout>
          <ErrorBoundary>
            <UserSelection />
          </ErrorBoundary>
        </Layout>
        {/* uuid:{uuid} */}
        {/* {console.log(allowedProjects)} */}

        <Layout>
          <ErrorBoundary>
            <NewTimesheet />
          </ErrorBoundary>
        </Layout>
        {user &&
            (user.role === "manager" || user.role === "admin") ? (
            <>
            <Layout>
              <ErrorBoundary>
                <Assistant />
              </ErrorBoundary>
            </Layout>

            <Layout>
              <ErrorBoundary>
                <AdvancedAssistant/>
              </ErrorBoundary>
            </Layout>
            </>
          ):('')}
      </UuidContext.Provider>
    </>
  );
}

export default WeeklyReports;

