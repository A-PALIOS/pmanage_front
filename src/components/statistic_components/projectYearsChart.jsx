import { useState, useEffect,useRef,useContext } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { addDays, startOfWeek, format, subWeeks, addWeeks } from "date-fns";
import axios from "axios";
import apiBaseUrl from "../../api_config";
import { useSelector } from "react-redux";
import { Toast } from "primereact/toast";
import { ProjectContext } from "../../pages/statistic_pages/project_details";
import { Chart } from "primereact/chart";
import Layout from "../../pages/Layout";
import ErrorBoundary from "../ErrorBoundary";

const ProjectYearsChart = () => {
    // const [timesheet, setTimesheet] = useState([]);
    const [id,setId]=useState("");
    const [projects,setProjects]=useState([]);

    const { years } = useContext(ProjectContext);
    
    const MonthlyChartForYear = ({ year }) => {
        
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
            <Layout>
                <ErrorBoundary>
                <h3>{year.year}</h3>
                <div >
                    
                    <Chart  type="bar" data={MonthlychartData} className="w-full md:w-40rem"/>
                </div>
                </ErrorBoundary>
            </Layout>
            
        );
    }

    

    
    return (
        <>
            <div key={years}>
                { 
                years?.map((year)=>{
                    return <MonthlyChartForYear key={year.year} year={year} />
                    })}

            </div>
        </>
    );
}
export default ProjectYearsChart