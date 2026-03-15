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
import { startOfMonth,subMonths,addMonths,format } from 'date-fns'
import { Dropdown } from 'primereact/dropdown'
import { useContext } from 'react'
import { ProjectContext } from '../../pages/statistic_pages/project_details.jsx'
import { TabView, TabPanel } from 'primereact/tabview';
import { Chart } from 'primereact/chart'

const ProjectDetailsList = () => {
    const {user} =useSelector((state)=>state.auth)
    const [details,setDetails]=useState([]);
    const [sortedYears,setSortedYears]=useState([]);
    const [loading, setLoading] = useState(true);

    const [activeIndex, setActiveIndex] = useState(0);
    
    const { project_id, setProjectId } = useContext(ProjectContext);
    const { years, setYears } = useContext(ProjectContext);


    useEffect(()=>{
        if(project_id){
            getProjectDetails();
        }
        setLoading(false);
        // console.log(userStat)
    },[user,project_id])

    
    const getProjectDetails = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/statistics/projectdetails/${project_id}`, {timeout: 5000});
            // 

            setDetails(response.data);
            const sorted = response.data.years.sort((a, b) => b.year - a.year);
            setSortedYears(sorted);
            setYears(sorted)
            
        } catch (error) {
            console.log("Custom error message: Failed to fetch project data");
            setStat([])
            if (error.response && error.response.status === 403) {
                console.log("You are not authorized to view this resource.");
                alert("Access denied! Please contact an administrator.");
            } else {
                console.log("An error occurred:", error.message);
            }
        }
        
    }

    const userchartData = {
        labels: details.users?.map(user => user.user_name),
        datasets: [
            {
                data: details.users?.map(user => user.total_hours),
                // backgroundColor: ["#42A5F5", "#66BB6A", "#FFA726", "#AB47BC", "#EC407A"], // Colors
                // hoverBackgroundColor: ["#64B5F6", "#81C784", "#FFB74D", "#BA68C8", "#F06292"]
            }
        ]
    };
    const taskchartData = {
        labels: details.tasks?.map(task => task.task_name), // User Names
        datasets: [
            {
                data: details.tasks?.map(task => task.total_hours),
                // backgroundColor: ["#42A5F5", "#66BB6A", "#FFA726", "#AB47BC", "#EC407A"],
                // hoverBackgroundColor: ["#64B5F6", "#81C784", "#FFB74D", "#BA68C8", "#F06292"]
            }
        ]
    };
    const YearlychartData = {
        labels: details.years?.map(year => year.year), // User Names
        datasets: [
            {
                label:details.years?.map(year => year.year),
                data: details.years?.map(year => year.total_hours),
                // backgroundColor: ["#42A5F5", "#66BB6A", "#FFA726", "#AB47BC", "#EC407A"],
                // hoverBackgroundColor: ["#64B5F6", "#81C784", "#FFB74D", "#BA68C8", "#F06292"]
            }
        ]
    };
    const MonthlyChartForYear = ({ year }) => {
        if (!details || !details.years || details.years.length === 0) {
            return <div>Loading...</div>; // or handle a case where data isn't available
        }
        console.log(year)

        const MonthlychartData = {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], // User Names
            datasets: [
                {
                    label:`${year.year}`,
                    data: year.months,
                    // backgroundColor: ["#42A5F5", "#66BB6A", "#FFA726", "#AB47BC", "#EC407A"],
                    // hoverBackgroundColor: ["#64B5F6", "#81C784", "#FFB74D", "#BA68C8", "#F06292"]
                }
            ]
        };
        return (
            <div >
                <h3>{year.year}</h3>
                <Chart  type="bar" data={MonthlychartData} />
            </div>
        );
    }

  return (
    <div>
        
        
        

        <div className="card">
            <div className="flex mb-2 gap-2 justify-content-end">
                <Button onClick={() => setActiveIndex(0)} className="w-2rem h-2rem p-0" rounded outlined={activeIndex !== 0} label="1" />
                <Button onClick={() => setActiveIndex(1)} className="w-2rem h-2rem p-0" rounded outlined={activeIndex !== 1} label="2" />
                <Button onClick={() => setActiveIndex(2)} className="w-2rem h-2rem p-0" rounded outlined={activeIndex !== 2} label="3" />
                <Button onClick={() => setActiveIndex(3)} className="w-2rem h-2rem p-0" rounded outlined={activeIndex !== 3} label="4" />

            </div>
            <TabView activeIndex={activeIndex} onTabChange={(e) => setActiveIndex(e.index)}>
                <TabPanel header="project">
                    <p>Customer: {details.customer_name} </p>
                    <p>Name: {details.project_name}</p>
                    <p>Total Hours: {details.total_hours}</p>
                </TabPanel>
                <TabPanel header="users" className='flex flex-wrap justify-content-around'> 
                    <DataTable value={details.users}
                        paginator 
                        stripedRows
                        rows={20} 
                        scrollable 
                        loading={loading} 
                    >
                        <Column field='user_name' header="Name" />
                        <Column field='total_hours' header="Total"/>
                        <Column 
                            header="Percentage" 
                            body={(rowData) => {
                                if (!details.total_hours) return "0%";
                                return ((rowData.total_hours / details.total_hours) * 100).toFixed(2) + "%";
                            }} 
                        />
                    </DataTable>
                    <Chart type='doughnut' data={userchartData} />
                </TabPanel>
                <TabPanel header="tasks" className='flex flex-wrap justify-content-around'>
                    <DataTable value={details.tasks}
                        paginator 
                        stripedRows
                        rows={20} 
                        scrollable 
                        loading={loading} 
                    >
                        <Column field='task_name' header="Name"/>
                        <Column field='total_hours' header="Total"/>
                        <Column 
                            header="Percentage" 
                            body={(rowData) => {
                                if (!details.total_hours) return "0%";
                                return ((rowData.total_hours / details.total_hours) * 100).toFixed(2) + "%";
                            }} 
                        />
                    </DataTable>
                    <Chart type='doughnut' data={taskchartData} />
                </TabPanel>
                <TabPanel header="Working Hours" className=' fullwidth'> 
                    <Chart type='bar' data={YearlychartData} />
                </TabPanel>
            </TabView>
        </div>
        {/* <div key={project_id}>
            { 
            sortedYears?.map((year)=>{
                 return <MonthlyChartForYear key={year.year} year={year} />
                console.log(year)})}

        </div> */}
        
    </div>
  )
}

export default ProjectDetailsList