import { Menubar } from "primereact/menubar";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { LogOut } from "../features/auth_slice";
import { Button } from "primereact/button";
import apiBaseFrontUrl from "../api_front_config";
import { useEffect, useState } from "react";
import { InputIcon } from "primereact/inputicon";
import { IconField } from "primereact/iconfield";
import { InputText } from "primereact/inputtext";
const Navbar=()=>{
    const {user} = useSelector((state=>state.auth));
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleLogout = () => {
        dispatch(LogOut()).then(() => {
            navigate("/");
        });
    };
    const [items,setItems]=useState([]);
    
    useEffect(()=>{
        if(user){
            if(user.role==="admin"){
                setItems([
                    { key:"home", label: "Home", icon: "pi pi-home",url:'/dashboard' },
                    { key:"report", label: "Weekly Report", icon: "pi pi-calendar-clock",url:'/report' },
                    { key:"statistics", label: "Statistical Report" ,icon:"pi pi-chart-bar",url:"/statistics"},
                    //{ key:"users", label: "Users", icon: "pi pi-users",url:'/users'},
                    { label:"Administration",items:[
                        { key:"customers", label: "Customers", icon: "pi pi-briefcase",url:'/customers' },
                        { key:"projects", label: "Projects", icon: "pi pi-book",url:'/projects' },
                        { key:"tasks", label: "Tasks", icon: "pi pi-file",url:'/tasks' },
                        { key:"teams", label: "Teams", icon: "pi pi-slack",url:'/teams' },
                        { key:"timesheets", label: "Timesheets", icon: "pi pi-calendar-clock",url:'/timesheets' }
                    ]},
                    { label:"System",items:[
                        { key:"users", label: "Users", icon: "pi pi-users",url:'/users'},
                        { key:"rules", label: "Rules", icon: "pi pi-cog",url:'/rules'},
                    ]},
                    // { key:"customers", label: "Customers", icon: "pi pi-briefcase",url:'/customers' },
                    // { key:"projects", label: "Projects", icon: "pi pi-book",url:'/projects' },
                    // { key:"tasks", label: "Tasks", icon: "pi pi-file",url:'/tasks' },
                    // { key:"teams", label: "Teams", icon: "pi pi-slack",url:'/teams' },
                    // { key:"timesheets", label: "Timesheets", icon: "pi pi-calendar-clock",url:'/timesheets' },
                ])
            }
            if(user.role==="manager"){
                setItems([
                    { key:"home", label: "Home", icon: "pi pi-home",url:'/dashboard' },
                    { key:"report", label: "Weekly Report", icon: "pi pi-calendar-clock",url:'/report' },
                    { key:"statistics", label: "Statistical Report" ,icon:"pi pi-chart-bar",url:"/statistics"},
                    // { key:"customers", label: "Customers", icon: "pi pi-users",url:'/customers' },
                    // { key:"projects", label: "Projects", icon: "pi pi-users",url:'/projects' },
                    // { key:"tasks", label: "Tasks", icon: "pi pi-users",url:'/tasks' },
                    // { key:"teams", label: "Teams", icon: "pi pi-users",url:'/teams' },
                    // { key:"timesheets", label: "Timesheets", icon: "pi pi-users",url:'/timesheets' },
                    { label:"Administration",items:[
                        { key:"customers", label: "Customers", icon: "pi pi-briefcase",url:'/customers' },
                        { key:"projects", label: "Projects", icon: "pi pi-book",url:'/projects' },
                        { key:"tasks", label: "Tasks", icon: "pi pi-file",url:'/tasks' },
                        { key:"teams", label: "Teams", icon: "pi pi-slack",url:'/teams' },
                        { key:"timesheets", label: "Timesheets", icon: "pi pi-calendar-clock",url:'/timesheets' }
                    ]},
                ])
            }
            if(user.role==="user"){
                setItems([
                    { key:"home", label: "Home", icon: "pi pi-home",url:'/dashboard' },
                    { key:"report", label: "Weekly Report", icon: "pi pi-calendar-clock",url:'/report' },
                    { key:"statistics", label: "Statistical Report" ,icon:"pi pi-chart-bar",url:"/statistics"},
                ])
            }
            
        }
    },[])

    // const items = [
    //     { key:"home", label: "Home", icon: "pi pi-home",url:'/dashboard' },
    //     { key:"report", label: "Weekly Report", icon: "pi pi-users",url:'/report' },
    //     { key:"users", label: "Users", icon: "pi pi-users",url:'/users'},
    //     { key:"customers", label: "Customers", icon: "pi pi-users",url:'/customers' },
    //     { key:"projects", label: "Projects", icon: "pi pi-users",url:'/projects' },
    //     { key:"tasks", label: "Tasks", icon: "pi pi-users",url:'/tasks' },
    //     { key:"teams", label: "Teams", icon: "pi pi-users",url:'/teams' },
    //     { key:"timesheets", label: "Timesheets", icon: "pi pi-users",url:'/timesheets' },
    // ];
    const end=[
        <div key="right-side-btns" className="flex gap-1">
            <span  className="p-text-secondary p-text-bold">
                {user? (
                    <Link  to={`${apiBaseFrontUrl}/users/edit/${user.uuid}`}>
                        <Button className="p-button-sm" outlined><InputIcon icon="pi pi-id-card "/> 
                            
                            <InputIcon className="pi pi-id-card pr-1" />{user.name}
                        </Button>
                    </Link>):('')
                }
            </span>
            
            <Button 
            outlined
            //label="Logout" 
            icon="pi pi-sign-out" 
            className="p-button-danger p-button-sm" 
            onClick={handleLogout} 
            />
        </div>
    ]
    return(
    <Menubar model={items} end={end}/>
    );
}
export default Navbar;
