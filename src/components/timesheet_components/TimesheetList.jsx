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
import ExportTimesheetsCSV from './TimesheetCsvExport.jsx'

const TimesheetList = () => {
    const {user} =useSelector((state)=>state.auth)
    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState(null);
    const [globalFilterValue, setGlobalFilterValue] = useState('');

    const [timesheets,setTimesheets]=useState([]);

    const [filteredRows, setFilteredRows] = useState([]);

    


    useEffect(()=>{
        getAllTimesheets();
        setLoading(false);
        initFilters();
    },[]);

    useEffect(()=>{
        setFilteredRows(timesheets)
    },[timesheets])

    ///REQUEST PROJECTS FROM SERVER AND SET CONST
    const getAllTimesheets = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/timesheets`, {timeout: 5000});
            //const projectData=response.data;
            const timesheetData = response.data.map(timesheet => ({
                ...timesheet,
                date: timesheet.date ? new Date(timesheet.date) : null
            }));
            setTimesheets(timesheetData);
            setFilteredRows(timesheetData);

            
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
    const deleteTimesheet = async(timesheetId)=>{
        await axios.delete(`${apiBaseUrl}/timesheets/${timesheetId}`);
        getAllTimesheets();
    }

    ///CLEAR ALL FILTERS FUNCTION
    const clearFilter = () => {
        initFilters();
        setFilteredRows(timesheets);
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
            'user.name': { value: null, matchMode: FilterMatchMode.STARTS_WITH },
           // email: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
            date: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.DATE_IS }] },
            hours: {  value: null, matchMode: FilterMatchMode.STARTS_WITH  },
            'project.name': { value: null, matchMode: FilterMatchMode.STARTS_WITH },
            'task.name': { value: null, matchMode: FilterMatchMode.STARTS_WITH },

           


            
        });
        setGlobalFilterValue('');
    };

    ///GLOBAL FILTER  CLEAR FILTER & SEARCH-BAR
    const renderHeader = () => {
        // console.log("filtered",filteredRows)
        return (
            <div className="flex justify-content-between flex-wrap">
                <div className="flex  flex-wrap gap-2">
                <Button type="button" icon="pi pi-filter-slash" label="Clear" outlined onClick={clearFilter} />
                <ExportTimesheetsCSV timesheets={filteredRows} />
                </div>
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
                
                    <Link to={`/timesheets/edit/${id}`}><Button className='action-button' outlined  icon="pi pi-pen-to-square" aria-label="Εdit" /></Link>
                </span>
            
                )}
                {user && user.role ==="admin" && (
                <span className='flex gap-1'>
                
                    <Link to={`/timesheets/edit/${id}`}><Button className='action-button' outlined  icon="pi pi-pen-to-square" aria-label="Εdit" /></Link>
                    <Button className='action-button' outlined icon="pi pi-trash" severity="danger" aria-label="delete" onClick={()=>deleteTimesheet(id)} />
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

    const dateBodyTemplate = (rowData) => {
        return formatDate(rowData.date);
    };

    const dateFilterTemplate = (options) => {
        return (<Calendar value={options.value} 
        onChange={(e) => options.filterCallback(e.value, options.index)} 
        dateFormat="dd/mm/yy" placeholder="mm/dd/yyyy" mask="99/99/9999" />);
    };

  return (


    <div className="card" >
        <h1 className='title'>Timesheet Management</h1>
        {user && (user.role ==="admin" || user.role==="manager") && (
            <Link to={"/timesheets/add"} className='button is-primary mb-2'>
                <Button label="Add New Timesheet" outlined icon="pi pi-plus-circle"/>
            </Link>
        )}

        <DataTable value={timesheets} 
            paginator 
            stripedRows
            rows={20} 
            scrollable 
            scrollHeight="600px" 
            loading={loading} 
            dataKey="id" 
            filters={filters} 
            globalFilterFields={[ 'user.name', 'date','hours','project.name','task.name']} 
            // onFilter={(e) => {
            //     setFilters(e.filters);                         
            //     setFilteredRows(e.filteredValue ?? timesheets); 
            //   }}
            onValueChange={(e) => setFilteredRows(e)}
            header={header} 
            emptyMessage="No user found.">
            <Column field="user.name" header="User Name"  filter filterPlaceholder="Search by name"  style={{ minWidth: '12rem' }}></Column>
            <Column field="date" header="date" dateFormat="dd/mm/yy" dataType="date" body={dateBodyTemplate}  filter filterElement={dateFilterTemplate}  style={{ minWidth: '12rem' }}></Column>
            <Column field="hours" header="hours"  filter filterPlaceholder="Search by name"  style={{ minWidth: '12rem' }}></Column>
            <Column field="project.name" header="project"  filter filterPlaceholder="Search by name"  style={{ minWidth: '12rem' }}></Column>
            <Column field="task.name" header="task"  filter filterPlaceholder="Search by name"  style={{ minWidth: '12rem' }}></Column>
            <Column header="Ενέργειες" field="id" body={actionsBodyTemplate} alignFrozen="right" frozen/>

        </DataTable>


    </div>
  )
}

export default TimesheetList