import { useState, useEffect,useRef,useContext } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { addDays, startOfWeek, format, subWeeks, addWeeks } from "date-fns";
import axios from "axios";
import apiBaseUrl from "../../api_config";
import { useSelector } from "react-redux";
import { Toast } from "primereact/toast";
// import { UuidContext } from "../../pages/weekly_reports";
import UuidContext from "../UuidContext";

export default function userSelection() {
    const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
    // const [timesheet, setTimesheet] = useState([]);
    const [uuid,setUUID]=useState("");
    const [users,setUsers]=useState([]);

    const { setUuid } = useContext(UuidContext);
    


    const {user} =useSelector((state)=>state.auth)
    
    ///IF ROLE EQUALS USER, USE USER UUID OTHERWISE CHOOSE A UUID
    useEffect(() => {
        if (user.role === "user") {
            setUUID(user.uuid);
            setUuid(user.uuid);
            
        } else if(user.role === "manager"){
            // setUUID("a1b49cb0-483a-416f-826e-194aaf1c652d");
            getMembers();
        }else if(user.role ==="admin"){
            getUsers();
        }
    }, [user]);
    

    //FETCH DATA FROM API'S
    useEffect(() => {
        if(uuid!==""){
        }
        
        
    }, [currentWeek,uuid]);

    
    
    ///REQUEST USERS FROM SERVER AND SET CONST
    const getUsers = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/users`, {timeout: 5000});
            const userData=response.data;
            setUsers(response.data);
            console.log(userData)

            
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

    ///REQUEST TeamMembers FROM SERVER AND SET CONST
    const getMembers = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/TeamsMembers/${user.uuid}`, {timeout: 5000});
            const userData=response.data;
            setUsers(response.data);
            console.log(userData)

            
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

    

    
    return (
        <>
            <div>
                {user.role === "user" ? (
                    <p>Current User ID: {uuid}</p>
                ) : (
                    <div>
                        <label>Select User:</label>
                        <Dropdown
                            value={uuid}
                            options={users}
                            optionLabel="name"  
                            optionValue="uuid"
                            onChange={(e) =>{
                                setUuid(e.value)
                                setUUID(e.value)}}
                            placeholder="Select a User"
                        />
                    </div>
                )}
            </div>
        </>
    );
}
