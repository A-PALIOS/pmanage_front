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


const CustomerList = () => {
    const {user} =useSelector((state)=>state.auth)
    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState(null);
    const [globalFilterValue, setGlobalFilterValue] = useState('');

    const [customers,setCustomers]=useState([]);


    useEffect(()=>{
        getCustomers();
        setLoading(false);
        initFilters();
    },[]);
    ///REQUEST CUSTOMERS FROM SERVER AND SET CONST
    const getCustomers = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/customers`, {timeout: 5000});
            const customerData=response.data;
            setCustomers(response.data);

            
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

    ///DELETE USER SESSION FROM SERVER  
    const deleteCustomer = async(customerId)=>{
        await axios.delete(`${apiBaseUrl}/customers/${customerId}`);
        getCustomers();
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
            email: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
            phone: {  value: null, matchMode: FilterMatchMode.STARTS_WITH  },
            company: {  value: null, matchMode: FilterMatchMode.STARTS_WITH  },


            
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
               
                {user && user.role!=="admin" &&(
                    <Link to={`/customers/edit/${id}`}><Button className='action-button' outlined  icon="pi pi-pen-to-square" aria-label="Εdit" /></Link>
                )}
                {user && user.role ==="admin" && (
                <span className='flex gap-1'>
                
                    <Link to={`/customers/edit/${id}`}><Button className='action-button' outlined  icon="pi pi-pen-to-square" aria-label="Εdit" /></Link>
                    <Button className='action-button' outlined icon="pi pi-trash" severity="danger" aria-label="delete" onClick={()=>deleteCustomer(id)} />
                </span>
            
                )}

            </div>
 
        );
    }

  return (


    <div className="card" >
        <h1 className='title'>Customer Management</h1>
        {user && (user.role ==="admin" || user.role ==="manager") && (
            <Link to={"/customers/add"} className='button is-primary mb-2'>
                <Button label="Add New Customer" outlined icon="pi pi-plus-circle"/>
            </Link>
        )}

        <DataTable value={customers} 
            paginator 
            stripedRows
            rows={20} 
            scrollable 
            scrollHeight="600px" 
            loading={loading} 
            dataKey="uuid" 
            filters={filters} 
            globalFilterFields={[ 'name', 'email','phone','company']} 
            header={header} 
            emptyMessage="No user found.">
            <Column field="name" header="Customer Name"  filter filterPlaceholder="Search by name"  style={{ minWidth: '12rem' }}></Column>
            <Column field="email" header="email"  filter filterPlaceholder="Search by email"  style={{ minWidth: '12rem' }}></Column>
            <Column field="phone" header="phone"  filter filterPlaceholder="Search by phone"  style={{ minWidth: '12rem' }}></Column>
            <Column field="company" header="company"  filter filterPlaceholder="Search by company"  style={{ minWidth: '12rem' }}></Column>

            <Column header="Actions" field="id" body={actionsBodyTemplate} alignFrozen="right" frozen/>

        </DataTable>


    </div>
  )
}

export default CustomerList