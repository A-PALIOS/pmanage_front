import React,{useState,useEffect} from 'react'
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
import { Calendar } from 'primereact/calendar'

const ProjectList = () => {
    const {user} =useSelector((state)=>state.auth)
    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState(null);
    const [globalFilterValue, setGlobalFilterValue] = useState('');

    const [projects,setProjects]=useState([]);
    


    useEffect(()=>{
        getProjects();
        setLoading(false);
        initFilters();
    },[]);
    ///REQUEST PROJECTS FROM SERVER AND SET CONST
    const getProjects = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/projects`, {timeout: 5000});
            //const projectData=response.data;
            const projectData = response.data.map(project => ({
                ...project,
                due_date: project.due_date ? new Date(project.due_date) : null,
                signed_date: project.signed_date ? new Date(project.signed_date) : null
            }));
            setProjects(projectData);

            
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

    ///DELETE PROJECT FROM SERVER  
    const deleteProject = async(projectId)=>{
        await axios.delete(`${apiBaseUrl}/projects/${projectId}`);
        getProjects();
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
            description: {  value: null, matchMode: FilterMatchMode.STARTS_WITH  },
            due_date: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.DATE_IS }] },
            signed_date: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.DATE_IS }] },
            status: {  value: null, matchMode: FilterMatchMode.STARTS_WITH  },
            "customer.name": {  value: null, matchMode: FilterMatchMode.STARTS_WITH  },


            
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
        return(

            <div className=" flex flex-wrap justify-content-center gap-3">
               
                {user && user.role==="user" &&(
                    <div>
                    </div>
                )}
                {user && user.role ==="manager" && (
                <span className='flex gap-1'>
                
                    <Link to={`/projects/edit/${id}`}><Button className='action-button' outlined  icon="pi pi-pen-to-square" aria-label="Εdit" /></Link>
                </span>
            
                )}

                {user && user.role ==="admin" && (
                <span className='flex gap-1'>
                
                    <Link to={`/projects/edit/${id}`}><Button className='action-button' outlined  icon="pi pi-pen-to-square" aria-label="Εdit" /></Link>
                    <Button className='action-button' outlined icon="pi pi-trash" severity="danger" aria-label="delete" onClick={()=>deleteProject(id)} />
                </span>
            
                )}

            </div>
 
        );
    }
    const formatDate = (value) => {
        let date = new Date(value);
        let epochDate = new Date('1970-01-01T00:00:00Z');
        if (date.getTime() === epochDate.getTime()) 
        {
            return null;
        }
        if (!isNaN(date)) {
            return date.toLocaleDateString('en-GB', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
            
        } else {
            return "Invalid date";
        }
    };

    const duedateBodyTemplate = (rowData) => {
        return formatDate(rowData.due_date);
    };

    const signeddateBodyTemplate = (rowData) => {
        return formatDate(rowData.signed_date);
    };

    const dateFilterTemplate = (options) => {
        return (<Calendar value={options.value} 
        onChange={(e) => options.filterCallback(e.value, options.index)} 
        dateFormat="dd/mm/yy" placeholder="mm/dd/yyyy" mask="99/99/9999" />);
    };

    

  return (


    <div className="card" >
        <h1 className='title'>Project Management</h1>
        {user && (user.role ==="admin" || user.role==="manager") && (
            <Link to={"/projects/add"} className='button is-primary mb-2'>
                <Button label="Add New Project" outlined icon="pi pi-plus-circle"/>
            </Link>
        )}

        <DataTable value={projects} 
            paginator 
            stripedRows
            rows={20} 
            scrollable 
            scrollHeight="600px" 
            loading={loading} 
            dataKey="uuid" 
            filters={filters} 
            globalFilterFields={[ 'name', 'description','due_date','signed_date','status','customer.name']} 
            header={header} 
            emptyMessage="No user found.">
            <Column field="name" header="Project Name"  filter filterPlaceholder="Search by name"  style={{ minWidth: '12rem' }}></Column>
            <Column field="description" header="description"  filter filterPlaceholder="Search by email"  style={{ minWidth: '12rem' }}></Column>
            <Column field="due_date" header="due_date"  dateFormat="dd/mm/yy" dataType="date" body={duedateBodyTemplate}  filter filterElement={dateFilterTemplate}   style={{ minWidth: '12rem' }}></Column>
            <Column field="signed_date" header="signed_date"  dateFormat="dd/mm/yy" dataType="date" body={signeddateBodyTemplate}  filter filterElement={dateFilterTemplate}  style={{ minWidth: '12rem' }}></Column>
            <Column field="status" header="status"  filter filterPlaceholder="Search by company"  style={{ minWidth: '12rem' }}></Column>
            <Column field="customer.name" header="customer"  filter filterPlaceholder="Search by company"  style={{ minWidth: '12rem' }}></Column>
            <Column header="Actions" field="id" body={actionsBodyTemplate} alignFrozen="right" frozen/>

        </DataTable>


    </div>
  )
}

export default ProjectList