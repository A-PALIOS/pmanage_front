import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import apiBaseUrl from '../../api_config.jsx';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';

const FormAddUser = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confPassword, setConfPassword] = useState("");
    const [role, setRole] = useState("");
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    //DROPDOWN OPTIONS FOR USER-ROLES
    const roleOptions = [
        { name: 'admin', code: 'admin' },
        { name: 'user', code: 'user' },
        { name: 'manager', code: 'manager' },
    ];
    ///SAVE FUNC POST TO CREATE-USER
    const saveUser = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${apiBaseUrl}/users`, {
                name:name,
                email:email,
                password:password,
                confPassword:confPassword,
                role:role.code,
            });
            navigate("/users");
        } catch (error) {
            if (error.response) {
                setMsg(error.response.data.msg);
            }
        }
    };

    return (
        <div>
            <h1 className='title'>Users Management</h1>
            <h2 className='subtitle'>Add new User</h2>
            <form onSubmit={saveUser}>
                <p className='has-text-centered'>{msg}</p>
                <div className="field">
                    <label className="label">Name</label>
                    <div className="control">
                        <InputText type="text" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder='name' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Email</label>
                    <div className="control">
                        <InputText type="text" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">password</label>
                    <div className="control">
                        <InputText type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='*********' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Repeat Password</label>
                    <div className="control">
                        <InputText type="password" className="input" value={confPassword} onChange={(e) => setConfPassword(e.target.value)} placeholder='*********' />
                    </div>
                </div>
                <div className="field">
                    <label className="label">Role</label>
                    <div className="control">
            
                        <div className="select is-fullwidth">
                            <Dropdown value={role} onChange={(e) => setRole(e.value)} options={roleOptions} placeholder='role' optionLabel="name"/>                            
                        </div>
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

export default FormAddUser;
