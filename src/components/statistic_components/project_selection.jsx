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

export default function ProjectSelection() {
    // const [timesheet, setTimesheet] = useState([]);
    const [id,setId]=useState("");
    const [projects,setProjects]=useState([]);

    const { setProjectId } = useContext(ProjectContext);
        
    ///IF ROLE EQUALS USER, USE USER UUID OTHERWISE CHOOSE A UUID
    useEffect(() => {
        getProjects();
    }, []);
    
    
    ///REQUEST USERS FROM SERVER AND SET CONST
    const getProjects = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/projects`, {timeout: 5000});
            const userData=response.data;
            setProjects(response.data);


            
        } catch (error) {
            console.log("Custom error message: Failed to fetch Projects");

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
            <div>
                
                <div>
                    <label>Select Project:</label>
                    <Dropdown
                        value={id}
                        options={projects}
                        optionLabel="name"  
                        optionValue="id"
                        onChange={(e) =>{
                            setProjectId(e.value)
                            setId(e.value)}}
                        placeholder="Select a Project"
                    />
                </div>
            
            </div>
        </>
    );
}
