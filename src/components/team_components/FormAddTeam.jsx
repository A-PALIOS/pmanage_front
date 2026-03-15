import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import apiBaseUrl from '../../api_config.jsx';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { MultiSelect } from 'primereact/multiselect';
import { useSelector } from 'react-redux';

const FormAddTeam = () => {
    const {user} =useSelector((state)=>state.auth)

    const [name, setName] = useState("");
    const [manager_id, setManager_id] = useState("");
    const [user_ids,setUser_ids]=useState([]);

    const [users,setUsers]=useState([])

    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    useEffect(()=>{
        getUsers();
    },[])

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



    ///SAVE FUNC POST TO CREATE-PROJECT
    const saveTeam = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${apiBaseUrl}/teams`, {
                name:name,
                manager_id:manager_id,
                user_ids:user_ids,
               
            });
            navigate("/teams");
        } catch (error) {
            if (error.response) {
                setMsg(error.response.data.msg);
            }
        }
    };

    return (
        <div>
            <h1 className='title'>Team Management</h1>
            <h2 className='subtitle'>Add New Team</h2>
            <form onSubmit={saveTeam}>
                <p className='has-text-centered'>{msg}</p>
                <div className="field">
                    <label className="label">Team Name</label>
                    <div className="control">
                        <InputText type="text" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder='Team Name' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Manager Name</label>
                    <div className="control">
                        <Dropdown value={manager_id} onChange={(e)=>setManager_id(e.target.value)} 
                        // options={users.filter} 
                        options={user && user.role === "admin"
                            ? users
                            : users.filter((u) => u?.uuid === user?.uuid)}
                        optionLabel="name" optionValue="uuid" placeholder='Manager Name'/>
                    </div>
                </div>
                <div className="field">
                    <label className="label">Team Members</label>
                    <div className="control">
                        <MultiSelect value={user_ids} onChange={(e) => setUser_ids(e.value)} options={users} optionLabel="name" optionValue="uuid" display="chip" placeholder="Choose Members" className="w-full md:w-20rem" />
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

export default FormAddTeam;
