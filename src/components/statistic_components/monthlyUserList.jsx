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
import { format,subMonths,addMonths,startOfMonth,endOfMonth,eachDayOfInterval } from 'date-fns'
import { Dropdown } from 'primereact/dropdown'


const MonthlyUserList = () => {
    const {user} =useSelector((state)=>state.auth)
    const [userStat,setUserStat]=useState([]);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const [uuid,setUUUID]=useState(id);

    const [currentMonth, setCurrentMonth] = useState(startOfMonth(new Date()));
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
        setMonthDays(generateMonthDays(currentMonth));
        // console.log(userStat)
    },[user,uuid,currentMonth])

    
    const getWeeklyUserStat = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/statistics/month/${uuid}/${currentMonth}`, {timeout: 5000});
           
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

    const generateMonthDays = (date) => {
        const monthStart = startOfMonth(new Date(date));
        const monthEnd = endOfMonth(new Date(date));
    
        return eachDayOfInterval({ start: monthStart, end: monthEnd }).map((day) =>({
            fullDate: format(day, "yyyy-MM-dd"),
            dayNumber: format(day, "dd"),
        })
        );
    };

    
  return (
    <div>

        <div className="flex align-items-center gap-2 mb-3">
            <Button icon="pi pi-angle-left" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} />
            <span>{format(currentMonth, "yyyy-MM-dd")}</span>
            <Button icon="pi pi-angle-right" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} />
        </div>
        {users && user.role!=="user" &&<Dropdown value={uuid} options={users} onChange={(e)=>setUUUID(e.target.value) } optionLabel='name' optionValue='uuid'/>
        }
        <DataTable value={userStat.projects} 
            paginator 
            stripedRows
            rows={20} 
            scrollable 
            scrollHeight="600px" 
            loading={loading} 
            dataKey="uuid" 
            //filters={filters} 
            //globalFilterFields={[ 'name','manager.name','usersString','manager_id']} 
            //header={header} 
            rowGroupMode="subheader" 
            groupRowsBy="project_name"
            footer={(
                <div style={{ fontWeight: "bold", textAlign: "right", padding: "10px" }}>
                    Total Monthly Hours: {userStat?.projects?.reduce((sum, project) => sum + Number(project.total_hours), 0)}
                </div>
            )}
            //header={headerTemplate}
            emptyMessage="No tasks found.">
            <Column field='project_name' header="Projects"  filter filterPlaceholder="Search by name" 
                body={(data) => {
                    return(
                    // <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{data.project_name}</span>
                    <InputText  value={data.project_name} readOnly size={5}/>
                    
                    
                )}}
            />

            <Column field="tasks" header="Tasks"  
                body={(rowData) => (
                    rowData.tasks.map((task) => (
                        <div key={task.task_id} style={{ fontWeight: "bold" }}>
                            {/* {task.task_name} */}
                            <InputText 
                                key={task.task_id}
                                value={task.task_name}
                                readOnly    
                                size={7}                    
                            />
                        </div>
                    ))
                )}  
            />
            {monthDays.map((fullDate,dayNumber) => (
                <Column key={fullDate} header={dayNumber} 
                    body={(rowData) => rowData.tasks?.map((task) =>{
                        const dateName=fullDate.fullDate
                        return( 
                        <div>
                            {/* {Number(task.daily_hours?.[dateName]) || 0}  */}
                            <InputNumber key={task.task_id}
                                value={task.daily_hours?.[dateName] ?? 0}
                                min={0} step={0.5} size={1}
                                readOnly
                            />
                        </div>
                        )}
                    )} 
                />
            ))}
            
             <Column field='project_name' header="Total"  filter filterPlaceholder="Search by name" 
                body={(data) => {
                    return(
                    // <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{data.project_name}</span>
                    <InputText  value={data.total_hours} readOnly size={5}/>
                )}}
            />

        </DataTable>
    </div>
  )
}

export default MonthlyUserList