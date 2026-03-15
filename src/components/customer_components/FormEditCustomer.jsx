import React,{useState,useEffect} from 'react'
import axios from 'axios'
import { useNavigate,useParams } from 'react-router-dom'
import apiBaseUrl from '../../api_config.jsx'
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';

const FormEditCustomer = () => {
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[phone,setPhone]=useState("");
    const[company,setCompany]=useState("");

    const[msg,setMsg]=useState("");
    const navigate = useNavigate();
    const{id} = useParams();
    console.log("idddddddddd",id)

    useEffect(()=>{
        getCustomerById();
    },[id]);

    //REQUEST FROM SERVER USER DETAILS FOR EDITING
    const getCustomerById = async()=>{
        try {
            const response=await axios.get(`${apiBaseUrl}/customers/${id}`, {timeout: 5000});
            setName(response.data.name);
            setEmail(response.data.email);
            setPhone(response.data.phone);
            setCompany(response.data.company);

        } catch (error) {
            if(error.response){
                setMsg(error.response.data.msg);
            }
        }
    }

    ///UPDATE USER
    const updateCustomer = async (e) =>{
        e.preventDefault();
        try{
            await axios.patch(`${apiBaseUrl}/customers/${id}`, {
                name:name,
                email:email,
                phone:phone,
                company:company
            }
        );
            navigate("/customers");
        }catch(error){
            if(error.response){
                setMsg(error.response.data.msg);
            }
        }
    }      
    return (
    <div>
        <h1 className='title'>Customer Management</h1>
        <h2 className='subtitle'>Update Customer</h2>
        <form onSubmit={updateCustomer}>
            <p className='has-text-centered'>{msg}</p>

            <div className="field">
                <label  className="label">Name</label>
                <div className="control">
                    <InputText type="text" className="input" value={name} onChange={(e)=>setName(e.target.value)} placeholder='Name'/>
                </div>
            </div>
            <div className="field">
                <label  className="label">Email</label>
                <div className="control">
                    <InputText type="text" className="input" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='Email'/>
                </div>
            </div>
            <div className="field">
                <label  className="label">Phone</label>
                <div className="control">
                    <InputText type="text" className="input" value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder='123-4567-890'/>
                </div>
            </div>
            <div className="field">
                <label  className="label">Company</label>
                <div className="control">
                    <InputText type="text" className="input" value={company} onChange={(e)=>setCompany(e.target.value)} placeholder='Company Name'/>
                </div>
            </div>
            <div className="field">
                <div className="control">
                    <Button type='submit' outlined className="button is-success is-fullwidth">Update</Button>
                </div>
            </div>
        </form>
    </div>
    )
}

export default FormEditCustomer