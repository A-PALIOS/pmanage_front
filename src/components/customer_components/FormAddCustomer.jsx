import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import apiBaseUrl from '../../api_config.jsx';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';

const FormAddCustomer = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [company, setCompany] = useState("");
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();


    ///SAVE FUNC POST TO CREATE-CUSTOMER
    const saveCustomer = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${apiBaseUrl}/customers`, {
                name:name,
                email:email,
                phone:phone,
                company:company,
               
            });
            navigate("/customers");
        } catch (error) {
            if (error.response) {
                setMsg(error.response.data.msg);
            }
        }
    };

    return (
        <div>
            <h1 className='title'>Customer Management</h1>
            <h2 className='subtitle'>Add New Customer</h2>
            <form onSubmit={saveCustomer}>
                <p className='has-text-centered'>{msg}</p>
                <div className="field">
                    <label className="label">Name</label>
                    <div className="control">
                        <InputText type="text" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder='Customer Name' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Email</label>
                    <div className="control">
                        <InputText type="text" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Phone</label>
                    <div className="control">
                        <InputText type="text" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder='123-4567-890' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Company</label>
                    <div className="control">
                        <InputText type="text" className="input" value={company} onChange={(e) => setCompany(e.target.value)} placeholder='Company Name' />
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

export default FormAddCustomer;
