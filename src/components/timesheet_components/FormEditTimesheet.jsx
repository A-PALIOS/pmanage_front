import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate,useParams } from 'react-router-dom';
import apiBaseUrl from '../../api_config.jsx';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { setDate, setHours } from 'date-fns';

const FormEditTimesheet = () => {
    const [date, setDate] = useState("");
    const [hours, setHours] = useState("");
    const [user_name, setUserName]=useState("");
    const [project_name, setProjectName] = useState("");
    const [task_name, setTaskName] = useState("");
    const [description,setDescription]=useState("");

    const [msg, setMsg] = useState("");
    const navigate = useNavigate();
    const{id} = useParams();


    useEffect(()=>{
        getTimesheetById();  
    },[id])

     ///REQUEST USERS FROM SERVER AND SET CONST
     const getTimesheetById = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/timesheets/${id}`, {timeout: 5000});
            const customerData=response.data;
            setUserName(response.data.user.name);
            setProjectName(response.data.project.name);
            setTaskName(response.data.task.name);
            setDate(response.data.date);
            setHours(response.data.hours);
            setDescription(response.data.description);
            console.log(response.data)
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

    ///SAVE FUNC POST TO CREATE-PROJECT
    const updateTimesheet = async (e) => {
        e.preventDefault();
        try {
            await axios.patch(`${apiBaseUrl}/timesheets/${id}`, {
                date:date,
                hours:hours,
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
            <form onSubmit={updateTimesheet}>
                <p className='has-text-centered'>{msg}</p>
                <div className="field">
                    <label className="label">User Name</label>
                    <div className="control">
                        <InputText type="text" className="input" value={user_name}  placeholder='Choose User'  readOnly/>
                    </div>
                </div>
                <div className="field">
                    <label className="label">project</label>
                    <div className="control">
                        <InputText type="text" className="input" value={project_name} placeholder='Choose Project'  readOnly/>
                    </div>
                </div>
                <div className="field">
                    <label className="label">task</label>
                    <div className="control">
                        <InputText type="text" className="input" value={task_name} placeholder='Choose Task'  readOnly/>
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
                        <InputText type="text" className="input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder='i.e. What did you do?' />
                    </div>
                </div>
                <div className="field">
                    <div className="control">
                        <Button outlined type='submit' className="button is-success is-fullwidth">Update</Button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default FormEditTimesheet;
