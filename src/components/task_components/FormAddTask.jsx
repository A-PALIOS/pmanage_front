import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import apiBaseUrl from '../../api_config.jsx';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';

const FormAddTask = () => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [due_date, setDue_date] = useState("");
    const [status, setStatus] = useState("");
    const [project_id, setProject_id] = useState("");

    const [projects,setProjects]=useState([]);

    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    const statusOptions=[
            {name:'To do',code:'to do'},
            {name:'In progress',code:'in progress'},
            {name:'Done',code:'done'},    
        ]

    useEffect(()=>{
        getProjects();
    },[])

     ///REQUEST CUSTOMERS FROM SERVER AND SET CONST
     const getProjects = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/projects`, {timeout: 5000});
            const customerData=response.data;
            setProjects(response.data);

            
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



    ///SAVE FUNC POST TO CREATE-PROJECT
    const saveTask = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${apiBaseUrl}/tasks`, {
                name:name,
                description:description,
                due_date:due_date,
                status:status,
                project_id:project_id
               
            });
            navigate("/tasks");
        } catch (error) {
            if (error.response) {
                setMsg(error.response.data.msg);
            }
        }
    };

    return (
        <div>
            <h1 className='title'>Task Management</h1>
            <h2 className='subtitle'>Add New Task</h2>
            <form onSubmit={saveTask}>
                <p className='has-text-centered'>{msg}</p>
                <div className="field">
                    <label className="label">Name</label>
                    <div className="control">
                        <InputText type="text" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder='Task Name' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Description</label>
                    <div className="control">
                        <InputText type="text" className="input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder='Task Descriptions' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Task Delivery Date</label>
                    <div className="control">
                        <InputText type="text" className="input" value={due_date} onChange={(e) => setDue_date(e.target.value)} placeholder='Task Delivery Date' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Status</label>
                    <div className="control">
                        <Dropdown value={status} onChange={(e)=>setStatus(e.target.value)} options={statusOptions} optionLabel="name" optionValue='code' placeholder='Task Status'/>
                    </div>
                </div>
                <div className="field">
                    <label className="label">Project</label>
                    <div className="control">
                        <Dropdown value={project_id} onChange={(e)=>setProject_id(e.target.value)} options={projects} optionLabel="name" optionValue="id" placeholder='Assign to Project'/>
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

export default FormAddTask;
