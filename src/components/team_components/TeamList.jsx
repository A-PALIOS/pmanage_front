import React,{useState,useEffect,useRef} from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import apiBaseUrl from '../../api_config.jsx'
import { useSelector } from 'react-redux'
import { FilterMatchMode, FilterOperator } from 'primereact/api';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { Dropdown } from 'primereact/dropdown'
import { Avatar } from 'primereact/avatar'
import { AvatarGroup } from 'primereact/avatargroup'
import { Tooltip } from 'primereact/tooltip'

const TeamList = () => {
    const {user} =useSelector((state)=>state.auth)
    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState(null);
    const [globalFilterValue, setGlobalFilterValue] = useState('');

    const [teams,setTeams]=useState([]);
    


    useEffect(()=>{
        getTeams();
        setLoading(false);
        initFilters();
    },[]);
    ///REQUEST TEANS FROM SERVER AND SET CONST
    const getTeams = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/teams`, {timeout: 5000});
            const taskData=response.data;
            const teamsData = response.data.map(team => ({
                ...team,
                usersString: team.users.map(user => `${user.name} ${user.email}`).join(", ") //CONVERTING TO STRING BECAUSE PRIMEREACT FILTERING DOESNT WORK WITH ARRAYS
            }));
            setTeams(teamsData);
            //setTeams(response.data);

            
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

    ///DELETE TEAM FROM SERVER  
    const deleteTeam = async(teamId)=>{
        await axios.delete(`${apiBaseUrl}/teams/${teamId}`);
        getTeams();
    }

    ///CLEAR ALL FILTERS FUNCTION
    const clearFilter = () => {
        initFilters();
    };
    ///GLOBAL FILTER FUNCTION
    const onGlobalFilterChange = (e) => {
        
        const value = e.target.value;
        let _filters = { ...filters };

        _filters['global'].value = value;

        setFilters(_filters);
        setGlobalFilterValue(value);
    };

    //INITIAL FILTERS
    const initFilters = () => {
        setFilters({
            global: { value: null, matchMode: FilterMatchMode.CONTAINS },
            name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
            // email: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
            "manager.name": {  value: null, matchMode: FilterMatchMode.STARTS_WITH  },
            usersString: {  value: null, matchMode: FilterMatchMode.CONTAINS  },
            // users: { value: null, matchMode: FilterMatchMode.STARTS_WITH }


            
        });
        setGlobalFilterValue('');
    };

    ///GLOBAL FILTER  CLEAR FILTER & SEARCH-BAR
    const renderHeader = () => {
        return (
            <div className="flex justify-content-between flex-wrap">
                <Button type="button" icon="pi pi-filter-slash" label="Clear" outlined onClick={clearFilter} />
                <IconField iconPosition="left">
                    <InputIcon className="pi pi-search" />
                    <InputText value={globalFilterValue} onChange={onGlobalFilterChange} placeholder="Keyword Search" />
                </IconField>
            </div>
        );
    };
    const header = renderHeader();

    ///ACTION BUTTONS FUNCTION
    const actionsBodyTemplate=(rowData)=>{
        const id=rowData.id
        const manager_uuid=rowData?.manager?.uuid
        // console.log(rowData)
        return(

            <div className=" flex flex-wrap justify-content-center gap-3">
               
                {user && user.role==="user" &&(
                    <div>
                    </div>
                )}
                {user && user.role ==="manager" && user.uuid===manager_uuid && (
                <span className='flex gap-1'>
                    <Link to={`/teams/edit/${id}`}><Button className='action-button' outlined  icon="pi pi-pen-to-square" aria-label="Εdit" /></Link>
                </span>
            
                )}
                {user && user.role ==="admin" && (
                <span className='flex gap-1'>
                    <Link to={`/teams/edit/${id}`}><Button className='action-button' outlined  icon="pi pi-pen-to-square" aria-label="Εdit" /></Link>
                    <Button className='action-button' outlined icon="pi pi-trash" severity="danger" aria-label="delete" onClick={()=>deleteTeam(id)} />
                </span>
            
                )}

            </div>
 
        );
    }

    //Initials for avatar of users
    const getInitials = (name = '') => {
        const parts = name.trim().split(/\s+/).filter(Boolean);
        if (parts.length >= 2) {
          return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        const first = parts[0] || '';
        return first.slice(0, 2).toUpperCase();
      };

    // const stringToHsl = (str = "", s = 60, l = 50) => {
    //   let hash = 0;
    //   for (let i = 0; i < str.length; i++)
    //     hash = str.charCodeAt(i) + ((hash << 5) - hash);
    //   const h = Math.abs(hash) % 360;
    //   return `hsl(${h} ${s}% ${l}%)`;
    // };
    const nameToColor = (name = '') => {
        let sum = 0;
        for (let i = 0; i < name.length; i++) {
          sum += name.charCodeAt(i);
        }
        const hue = sum % 360;             
        return `hsl(${hue}, 65%, 55%)`;    
      };

    //BODY TEMPLATE FOR USERS COLUMN
    // const usersBodyTemplate = (rowData) =>{
    //     return(    
    //     rowData.users.map(user => (
                
    //             <div key={user.email}>
    //                 {user.name==="antonis" ? ("palios"):("")}
    //                 <span><strong>Name:</strong> <span style={{color:"lime"}}>{user.name}</span> </span><br />
    //                 <span><strong>Email:</strong> <span style={{color:"lime"}}>{user.email}</span> </span><br /><br />
    //             </div>
    //         ))        
    //     )
        
    // }
    const usersBodyTemplate = (rowData) => {
        const users = rowData.users || [];
      
        if (!users.length) return <span className="text-500">—</span>;
      
        return (
          <>
            <Tooltip target=".user-avatar" showDelay={150} hideDelay={50} />
      
            <AvatarGroup>
              {users.map((u) => {
                const initials = getInitials(u.name || u.email || '');
                const bg = nameToColor(u.name || u.email);
                const tooltip = `${u.name || '(χωρίς όνομα)'}\n${u.email || ''}`;
      
                return (
                  <Avatar
                    key={u.email || u.name}
                    label={initials}
                    shape="circle"
                    className="user-avatar mr-2"
                    style={{
                      background: bg,
                      color: '#fff',
                      width: '2rem',
                      height: '2rem',
                      fontSize: '0.9rem'
                    }}

                    data-pr-tooltip={tooltip}
                    data-pr-position="top"
                    aria-label={tooltip}
                  />
                );
              })}
            </AvatarGroup>
          </>
        );
      };
      

  return (


    <div className="card" >
        <h1 className='title'>Team Management</h1>
        {user && (user.role ==="admin" || user.role==="manager")&& (
            <Link to={"/teams/add"} className='button is-primary mb-2'>
                <Button label="Add New Team" outlined icon="pi pi-plus-circle"/>
            </Link>
        )}
        <DataTable value={teams} 
            paginator 
            stripedRows
            rows={20} 
            scrollable 
            scrollHeight="600px" 
            loading={loading} 
            dataKey="uuid" 
            filters={filters} 
            globalFilterFields={[ 'name','manager.name','usersString','manager_id']} 
            header={header} 
            emptyMessage="No tasks found.">
            <Column field="name" header="Team Name"  filter filterPlaceholder="Search by name"  style={{ minWidth: '12rem' }}></Column>
            <Column field="manager.name" header="manager"  filter filterPlaceholder="Search by company"  style={{ minWidth: '12rem' }}></Column>
            <Column field="usersString" header="users"  style={{ minWidth: '12rem' }} body={usersBodyTemplate} filter filterPlaceholder="Search by name or email" ></Column>

            <Column header="Actions" field="id" body={actionsBodyTemplate} alignFrozen="right" frozen/>

        </DataTable>


    </div>
  )
}

export default TeamList