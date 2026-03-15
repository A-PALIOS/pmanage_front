import React,{useState,useEffect} from 'react'
import axios from 'axios'
import { useNavigate,useParams } from 'react-router-dom'
import apiBaseUrl from '../../api_config.jsx'
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { MultiSelect } from 'primereact/multiselect';
import { useSelector } from 'react-redux';

const FormEditTeam = () => {
    const {user} =useSelector((state)=>state.auth)
    const [name, setName] = useState("");
    const [manager_id, setManager_id] = useState("");
    const [user_ids,setUser_ids]=useState([]);

    const [users,setUsers]=useState([])

    const[msg,setMsg]=useState("");
    const navigate = useNavigate();
    const{id} = useParams();

    useEffect(()=>{
        getTeamById();
        getUsers();
        
    },[id]);



    ///REQUEST CUSTOMERS FROM SERVER AND SET CONST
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

    //REQUEST FROM SERVER TASK DETAILS FOR EDITING
    const getTeamById = async()=>{
        try {
            const response=await axios.get(`${apiBaseUrl}/teams/${id}`, {timeout: 5000});
            setName(response.data.name);
            setManager_id(response.data.manager.uuid);
            const userUUIDs = response.data.users.map(user => user.uuid);
            setUser_ids(userUUIDs)
            




        } catch (error) {
            if(error.response){
                setMsg(error.response.data.msg);
            }
        }

    }

    ///UPDATE TASK
    const updateTeam = async (e) =>{
        e.preventDefault();
        try{
            await axios.patch(`${apiBaseUrl}/teams/${id}`, {
                name:name,
                manager_id:manager_id,
                user_ids:user_ids,
            }
        );
            navigate("/teams");
        }catch(error){
            if(error.response){
                setMsg(error.response.data.msg);
            }
        }
    }      
    return (
    <div>
        {            
            console.log(manager_id)
            
        }
        <h1 className='title'>Team Management</h1>
        <h2 className='subtitle'>Update Team</h2>
        <form onSubmit={updateTeam}>
            <p className='has-text-centered'>{msg}</p>
            <div className="field">
                <label className="label">Team Name</label>
                <div className="control">
                    <InputText type="text" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder='Team Name' disabled={user && (user.uuid!==manager_id && user.role!="admin")}/>
                </div>
            </div>
            <div className="field">
                <label className="label">Manager Name</label>
                <div className="control">
                    <Dropdown value={manager_id} onChange={(e)=>setManager_id(e.target.value)} options={users} optionLabel="name" optionValue="uuid" placeholder='Assign to Project' disabled={user && (user.uuid!==manager_id && user.role!="admin")}/>
                </div>
            </div>
            <div className="field">
                <label className="label">Team Members</label>
                <div className="control">
                    <MultiSelect value={user_ids} onChange={(e) => setUser_ids(e.value)} options={users} optionLabel="name" optionValue="uuid" display="chip" placeholder="Choose Members" className="w-full md:w-20rem" disabled={user && (user.uuid!==manager_id && user.role!="admin")}/>
                </div>
            </div>
            
            <div className="field">
                <div className="control">
                    <Button outlined type='submit' className="button is-success is-fullwidth" disabled={user && (user.uuid!==manager_id && user.role!="admin")}>Update</Button>
                </div>
            </div>
        </form>
    </div>
    )
}

export default FormEditTeam