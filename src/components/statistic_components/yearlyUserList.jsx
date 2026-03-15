import React,{useState,useEffect} from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import apiBaseUrl from '../../api_config.jsx'
import { useSelector } from 'react-redux'
import { FilterMatchMode, FilterOperator } from 'primereact/api';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import "../../../css/ripple.css"
import { useParams } from 'react-router-dom'
import { InputNumber } from 'primereact/inputnumber'
import { format,subMonths,addMonths,startOfMonth,endOfMonth,eachDayOfInterval,getYear,addYears,subYears,getDate,isThisYear } from 'date-fns'
import { Dropdown } from 'primereact/dropdown'


const YearlyUserList = () => {
    const {user} =useSelector((state)=>state.auth)
    const [userStat,setUserStat]=useState([]);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const [uuid,setUUUID]=useState(id);

    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
    const [users,setUsers]=useState([]);
    const [monthDays,setMonthDays]=useState([]) 
    

    useEffect(()=>{
        if(user.role==="manager"){
            getMembers();
        }else if(user.role==="admin"){
            getUsers();
        }
        getWeeklyUserStat();
        setLoading(false);
        // setMonthDays(generateMonthDays(currentYear));
        // console.log(userStat)
    },[user,uuid,currentYear])

    
    const getWeeklyUserStat = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/statistics/year/${uuid}/${currentYear}`, {timeout: 5000});
            
            setUserStat(response.data);
            //setTeams(response.data);

            
        } catch (error) {
            console.log("Custom error message: Failed to fetch user data");

            if (error.response && error.response.status === 403) {
                console.log("You are not authorized to view this resource.");
                alert("Access denied! Please contact an administrator.");
            } else {
                console.log("An error occurred:", error.message);
            }
        }
        
    }
    const getUsers = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/users`, {timeout: 5000});
            const userData=response.data;
            setUsers(response.data);


            
        } catch (error) {
            console.log("Custom error message: Failed to fetch customers");

            if (error.response && error.response.status === 403) {
                console.log("You are not authorized to view this resource.");
                alert("Access denied! Please contact an administrator.");
            } else {
                console.log("An error occurred:", error.message);
            }
        }
        
    }
    const getMembers = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/TeamsMembers/${user.uuid}`, {timeout: 5000});
            const userData=response.data;
            setUsers(response.data);


            
        } catch (error) {
            console.log("Custom error message: Failed to fetch customers");

            if (error.response && error.response.status === 403) {
                console.log("You are not authorized to view this resource.");
                alert("Access denied! Please contact an administrator.");
            } else {
                console.log("An error occurred:", error.message);
            }
        }
        
    }
  
    
  return (
    <div>
        <div className="flex align-items-center gap-2 mb-3">
            <Button icon="pi pi-angle-left" onClick={() => setCurrentYear(currentYear - 1)} />
            <span>{format(new Date(currentYear, 0, 1), "yyyy")}</span>
            <Button icon="pi pi-angle-right" onClick={() => setCurrentYear(currentYear + 1)} />
        </div>
        {users && user.role!=="user" &&<Dropdown value={uuid} options={users} onChange={(e)=>setUUUID(e.target.value) } optionLabel='name' optionValue='uuid'/>
        }

        <DataTable value={userStat?.months?.filter(month => month.total_hours > 0) || []} rowGroupMode="subheader" groupRowsBy="month">
            <Column field="month" header="Month" />
            <Column 
                header="Total Hours"
                body={(rowData) => rowData.total_hours}
            />
            <Column
                header="Projects"
                body={(rowData) => (
                    <DataTable value={rowData.projects} scrollable stripedRows rows={5} paginator>
                        <Column field="project_name" header="Project Name" />

                        <Column 
                            header="Total Hours"
                            body={(project) => project.total_hours}
                        />

                        <Column
                            header="Tasks"
                            body={(project) => (
                                <DataTable value={project.tasks} rows={5} paginator>
                                    <Column field="task_name" header="Task Name" />

                                    <Column 
                                        header="Total Hours"
                                        body={(task) => task.total_hours}
                                    />
                                </DataTable>
                            )}
                        />
                    </DataTable>
                )}
            />
        </DataTable>


        

    </div>
  )
}

export default YearlyUserList