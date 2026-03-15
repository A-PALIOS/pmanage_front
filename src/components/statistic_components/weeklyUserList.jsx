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
import { startOfWeek,subWeeks,addWeeks,format } from 'date-fns'
import { Dropdown } from 'primereact/dropdown'


const WeeklyUserList = () => {
    const {user} =useSelector((state)=>state.auth)
    const [userStat,setUserStat]=useState([]);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const [uuid,setUUUID]=useState(id);

    const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
    const [users,setUsers]=useState([]);
    

    useEffect(()=>{
        if(user.role==="manager"){
            getMembers();
        }else if(user.role==="admin"){
            getUsers();
        }
        getWeeklyUserStat();
        setLoading(false);
        // console.log(userStat)
    },[user,uuid,currentWeek])

    
    const getWeeklyUserStat = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/statistics/week/${uuid}/${currentWeek}`, {timeout: 5000});
           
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
            <Button icon="pi pi-angle-left" onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))} />
            <span>{format(currentWeek, "yyyy-MM-dd")}</span>
            <Button icon="pi pi-angle-right" onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))} />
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
                    Total Weekly Hours: {userStat?.projects?.reduce((sum, project) => sum + Number(project.total_hours), 0)}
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
            <Column field='Monday' key={"Monday"} header="Monday"  
                body={(rowData) => (
                    rowData.tasks.map((task) => (
                        // <div key={task.task_id} style={{ paddingLeft: "20px" }}>
                        //     {task.daily_hours["Monday"] || 0} 
                        // </div>
                        <div key={task.task_id} >
                        <InputNumber key={task.task_id}
                            value={task.daily_hours["Monday"] ?? 0}
                            min={0} step={0.5} size={1}
                            readOnly
                        />
                        </div>
                    ))
                )}
                footer={() => (
                    <strong>
                        {userStat?.projects?.reduce((sum, project) => 
                            sum + project.tasks.reduce((taskSum, task) => taskSum + (Number(task.daily_hours["Monday"]) || 0), 0), 0
                        )}
                    </strong>
                )}
            />
            <Column field='Tuesday' key={"Tuesday"} header="Tuesday"  
                body={(rowData) => (
                    rowData.tasks.map((task) => (
                        <div key={task.task_id} >
                            <InputNumber key={task.task_id}
                                value={task.daily_hours["Tuesday"] ?? 0}
                                min={0} step={0.5} size={1}
                                readOnly
                            />
                        </div>
                    ))
                )}
                footer={() => (
                    <strong>
                        {userStat?.projects?.reduce((sum, project) => 
                            sum + project.tasks.reduce((taskSum, task) => taskSum + (Number(task.daily_hours["Tuesday"]) || 0), 0), 0
                        )}
                    </strong>
                )}
            />
            <Column field='Wednesday' key={"Wednesday"} header="Wednesday" 
                body={(rowData) => (
                    rowData.tasks.map((task) => (
                        <div key={task.task_id} >
                            <InputNumber key={task.task_id}
                                value={task.daily_hours["Wednesday"] ?? 0}
                                min={0} step={0.5} size={1}
                                readOnly
                            /> 
                        </div>
                    ))
                )}
                footer={() => (
                    <strong>
                        {userStat?.projects?.reduce((sum, project) => 
                            sum + project.tasks.reduce((taskSum, task) => taskSum + (Number(task.daily_hours["Wednesday"]) || 0), 0), 0
                        )}
                    </strong>
                )}
            />
            <Column field='Thursday' key={"Thursday"} header="Thursday" 
                body={(rowData) => (
                    rowData.tasks.map((task) => (
                        <div key={task.task_id}>
                            <InputNumber key={task.task_id}
                                value={task.daily_hours["Thursday"] ?? 0}
                                min={0} step={0.5} size={1}
                                readOnly
                            /> 
                        </div>
                    ))
                )}
                footer={() => (
                    <strong>
                        {userStat?.projects?.reduce((sum, project) => 
                            sum + project.tasks.reduce((taskSum, task) => taskSum + (Number(task.daily_hours["Thursday"]) || 0), 0), 0
                        )}
                    </strong>
                )}
            />
            <Column field='Friday' key={"Friday"} header="Friday" 
                body={(rowData) => (
                    rowData.tasks.map((task) => (
                        <div key={task.task_id}>
                            <InputNumber key={task.task_id}
                                value={task.daily_hours["Friday"] ?? 0}
                                min={0} step={0.5} size={1}
                                readOnly
                            />
                        </div>
                    ))
                )}
                footer={() => (
                    <strong>
                        {userStat?.projects?.reduce((sum, project) => 
                            sum + project.tasks.reduce((taskSum, task) => taskSum + (Number(task.daily_hours["Friday"]) || 0), 0), 0
                        )}
                    </strong>
                )}
            />
            <Column field='Saturday' key={"Saturday"} header="Saturday" 
                body={(rowData) => (
                    rowData.tasks.map((task) => (
                        <div key={task.task_id}>
                            <InputNumber key={task.task_id}
                                value={task.daily_hours["Saturday"] ?? 0}
                                min={0} step={0.5} size={1}
                                readOnly
                            />
                        </div>
                    ))
                )}
                footer={() => (
                    <strong>
                        {userStat?.projects?.reduce((sum, project) => 
                            sum + project.tasks.reduce((taskSum, task) => taskSum + (Number(task.daily_hours["Saturday"]) || 0), 0), 0
                        )}
                    </strong>
                )}
            />
            <Column field='Sunday' key={"Sunday"} header="Sunday" 
                body={(rowData) => (
                    rowData.tasks.map((task) => (
                        <div key={task.task_id}>
                            <InputNumber key={task.task_id}
                                value={task.daily_hours["Sunday"] ?? 0}
                                min={0} step={0.5} size={1}
                                readOnly
                            /> 
                        </div>
                    ))
                )}
                footer={() => (
                    <strong>
                        {userStat?.projects?.reduce((sum, project) => 
                            sum + project.tasks.reduce((taskSum, task) => taskSum + (Number(task.daily_hours["Sunday"]) || 0), 0), 0
                        )}
                    </strong>
                )}
            />
             <Column field='project_name' header="Projects"  filter filterPlaceholder="Search by name" 
                body={(data) => {
                    return(
                    // <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{data.project_name}</span>
                    <InputText  value={data.total_hours} readOnly size={5}/>
                )}}
            />

            {/* <Column field="manager.name" header="manager"  filter filterPlaceholder="Search by company"  style={{ minWidth: '12rem' }}></Column>
            <Column field="usersString" header="users"  style={{ minWidth: '12rem' }} body={usersBodyTemplate} filter filterPlaceholder="Search by name or email" ></Column> */}

        </DataTable>
    </div>
  )
}

export default WeeklyUserList