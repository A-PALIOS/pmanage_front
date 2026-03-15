import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import apiBaseUrl from '../../api_config.jsx';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { setDate, setHours } from 'date-fns';

const FormAddTimesheet = () => {
    const [date, setDate] = useState("");
    const [hours, setHours] = useState("");
    const [user_uuid, setUserId]=useState("");
    const [project_id, setProjectId] = useState("");
    const [task_id, setTaskId] = useState("");
    const [filteredTasks, setFilteredTasks] = useState([]);
    const [description,setDescription]=useState("")
    

    const [users,setUsers]=useState([]);
    const [projectsTasks,setProjectsTasks]=useState([])

    const [msg, setMsg] = useState("");
    const navigate = useNavigate();


    useEffect(()=>{
        getUsers();
        if(user_uuid){
            getUserProjects();
        }
        
    },[user_uuid])

     ///REQUEST USERS FROM SERVER AND SET CONST
     const getUsers = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/users`, {timeout: 5000});
            const customerData=response.data;
            setUsers(response.data);

            
        } catch (error) {
            console.log("Custom error message: Failed to fetch users");

            if (error.response && error.response.status === 403) {
                console.log("You are not authorized to view this resource.");
                alert("Access denied! Please contact an administrator.");
            } else {
                console.log("An error occurred:", error.message);
            }
        }
        
    }

    ///REQUEST CUSTOMERS FROM SERVER AND SET CONST
    // const getProjectTasks = async() =>{
    //     try {
    //         const response = await axios.get(`${apiBaseUrl}/projects-with-tasks`, {timeout: 5000});
    //         const customerData=response.data;
    //         setProjectsTasks(response.data);

            
    //     } catch (error) {
    //         console.log("Custom error message: Failed to fetch project-tasks");

    //         if (error.response && error.response.status === 403) {
    //             console.log("You are not authorized to view this resource.");
    //             alert("Access denied! Please contact an administrator.");
    //         } else {
    //             console.log("An error occurred:", error.message);
    //         }
    //     }
    // }
    /////REQUEST PROJECST(WITH TASKS) ASSIGNED TO A USER THROUGH THEIR TEAM
    const getUserProjects = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/user-projects/${user_uuid}`, {timeout: 5000});
            const customerData=response.data;
            setProjectsTasks(response.data);

            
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

    /// HANDLE PROJECT SELECTION - FILTER TASKS
    const handleProjectChange = (e) => {
        const selectedProjectId = e.value;
        setProjectId(selectedProjectId);

        const selectedProject = projectsTasks.find(project => project.id === selectedProjectId);
        setFilteredTasks(selectedProject ? selectedProject.tasks : []);
        setTaskId(""); 
    };

    ///SAVE FUNC POST TO CREATE-PROJECT
    const saveProject = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${apiBaseUrl}/timesheets`, {
                date:date,
                hours:hours,
                user_id:user_uuid,
                project_id:project_id,
                task_id:task_id,
                description:description,
            });
            navigate("/timesheets");
        } catch (error) {
            if (error.response) {
                setMsg(error.response.data.msg);
            }
        }
    };

    return (
        <div>
            <h1 className='title'>Timesheet Management</h1>
            <h2 className='subtitle'>Add New Timesheet</h2>
            <form onSubmit={saveProject}>
                <p className='has-text-centered'>{msg}</p>
                <div className="field">
                    <label className="label">User Name</label>
                    <div className="control">
                        <Dropdown value={user_uuid} onChange={(e)=>setUserId(e.target.value)} options={users} optionLabel="name" optionValue='uuid' placeholder='Choose User'/>
                    </div>
                </div>
                {user_uuid}
                <div className="field">
                    <label className="label">Project</label>
                    <div className="control">
                        <Dropdown
                            value={project_id}
                            onChange={handleProjectChange}
                            options={projectsTasks}
                            optionLabel="name"
                            optionValue="id"
                            placeholder="Choose Project"
                        />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Task</label>
                    <div className="control">
                        <Dropdown
                            value={task_id}
                            onChange={(e) => setTaskId(e.value)}
                            options={filteredTasks}
                            optionLabel="name"
                            optionValue="id"
                            placeholder="Choose Task"
                            disabled={!project_id} 
                        />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Date</label>
                    <div className="control">
                        <InputText type="text" className="input" value={date} onChange={(e) => setDate(e.target.value)} placeholder='i.e. 2025-12-29' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Hours</label>
                    <div className="control">
                        <InputText type="text" className="input" value={hours} onChange={(e) => setHours(e.target.value)} placeholder='i.e. 8.30' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Description</label>
                    <div className="control">
                        <InputText type="text" className="input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder='i.e. 8.30' />
                    </div>
                </div>
                <div className="field">
                    <div className="control">
                        <Button outlined type='submit' className="button is-success is-fullwidth">Save</Button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default FormAddTimesheet;
