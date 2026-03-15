import React,{useState,useEffect} from 'react'
import axios from 'axios'
import { useNavigate,useParams } from 'react-router-dom'
import apiBaseUrl from '../../api_config.jsx'
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';

const FormEditProject = () => {
    const[name,setName]=useState("");
    const[description,setDescription]=useState("");
    const[due_date,setDue_date]=useState("");
    const[signed_date,setSigned_date]=useState("");
    const[status,setStatus]=useState("");
    const[customer_id,setCustomer_id]=useState("");

    const[customers,setCustomers]=useState([]);

    const statusOptions=[
        {name:'In talks',code:'in talks'},
        {name:'In progress',code:'in progress'},
        {name:'Completed',code:'complete'},
        {name:'Delivered',code:'delivered'},

    ]

    const[msg,setMsg]=useState("");
    const navigate = useNavigate();
    const{id} = useParams();

    useEffect(()=>{
        getProjectById();
        getCustomers();
    },[id]);


    ///REQUEST CUSTOMERS FROM SERVER AND SET CONST
    const getCustomers = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/customers`, {timeout: 5000});
            const customerData=response.data;
            setCustomers(response.data);

            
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

    //REQUEST FROM SERVER PROJECT DETAILS FOR EDITING
    const getProjectById = async()=>{
        try {
            const response=await axios.get(`${apiBaseUrl}/projects/${id}`, {timeout: 5000});
            setName(response.data.name);
            setDescription(response.data.description);
            setDue_date(response.data.due_date);
            setSigned_date(response.data.signed_date);
            setStatus(response.data.status);
            setCustomer_id(response.data.customer_id);

        } catch (error) {
            if(error.response){
                setMsg(error.response.data.msg);
            }
        }
    }

    ///UPDATE PROJECT
    const updateProject = async (e) =>{
        e.preventDefault();
        try{
            await axios.patch(`${apiBaseUrl}/projects/${id}`, {
                name:name,
                description:description,
                due_date:due_date,
                signed_date:signed_date,
                status:status,
                customer_id:customer_id
            }
        );
            navigate("/projects");
        }catch(error){
            if(error.response){
                setMsg(error.response.data.msg);
            }
        }
    }      
    return (
    <div>
        <h1 className='title'>Project Management</h1>
        <h2 className='subtitle'>Update Project</h2>
        <form onSubmit={updateProject}>
            <p className='has-text-centered'>{msg}</p>
            <div className="field">
                <label className="label">Name</label>
                <div className="control">
                    <InputText type="text" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder='Project Name' />
                </div>
            </div>
            <div className="field">
                <label className="label">Description</label>
                <div className="control">
                    <InputText type="text" className="input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder='Project Description' />
                </div>
            </div>
            <div className="field">
                <label className="label">Project Delivery Date</label>
                <div className="control">
                    <InputText type="text" className="input" value={due_date} onChange={(e) => setDue_date(e.target.value)} placeholder='Project Delivery Date' />
                </div>
            </div>
            <div className="field">
                <label className="label">Contract Sign Date</label>
                <div className="control">
                    <InputText type="text" className="input" value={signed_date} onChange={(e) => setSigned_date(e.target.value)} placeholder='Contract Sign Date' />
                </div>
            </div>
            <div className="field">
                <label className="label">Status</label>
                <div className="control">
                    <Dropdown value={status} onChange={(e)=>setStatus(e.target.value)} options={statusOptions} optionLabel="name" optionValue='code' placeholder='Project Status'/>
                </div>
            </div>
            <div className="field">
                <label className="label">Customer</label>
                <div className="control">
                    <Dropdown value={customer_id} onChange={(e)=>setCustomer_id(e.target.value)} options={customers} optionLabel="name" optionValue="id" placeholder='Customer'/>
                </div>
            </div>
            <div className="field">
                <div className="control">
                    <Button outlined type='submit' className="button is-success is-fullwidth">Update</Button>
                </div>
            </div>
        </form>
    </div>
    )
}

export default FormEditProject