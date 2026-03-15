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


const WeeklyList = () => {
    const {user} =useSelector((state)=>state.auth)
    const [stat,setStat]=useState([]);
    const [loading, setLoading] = useState(true);

    const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
    

    useEffect(()=>{
        getWeeklyStat();
        setLoading(false);
        // console.log(userStat)
    },[user,currentWeek])

    
    const getWeeklyStat = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/statistics/all/week/${currentWeek}`, {timeout: 5000});
        
            const statData = response.data.users.map(user => ({
                ...user,
                projectString: user.projects.map(project => `${project.project_name} ${project.total_hours}`).join(", ") //CONVERTING TO STRING BECAUSE PRIMEREACT FILTERING DOESNT WORK WITH ARRAYS
            }));

            setStat(statData);

            
        } catch (error) {
            console.log("Custom error message: Failed to fetch user data");
            setStat([])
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
        <DataTable value={stat}
            paginator 
            stripedRows
            rows={20} 
            scrollable 
            loading={loading} 
        >
            <Column field='user_name' header="Name"/>
            <Column field='total_hours' header="Total"/>
            <Column field='overtime_alert' header="Overtime"/>
            <Column field='days_worked' header="#Days Worked"/>
            <Column field='projectString' header="Projects" 
                body={(rowData) => ( 
                    <DataTable value={rowData.projects} scrollable stripedRows rows={5} paginator>
                        <Column field='project_name'  header="Name"/>
                        <Column field='total_hours'  header="Total"/>
                    </DataTable>

                )}
            />






        </DataTable>
    </div>
  )
}

export default WeeklyList