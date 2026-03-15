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
import "../../../css/ripple.css"
import apiBaseFrontUrl from '../../api_front_config.jsx'


const StatisticsList = () => {
    const {user} =useSelector((state)=>state.auth)
    

  return (
    <div className='flex-container'>

        <div className='flex justify-content-around pb-2 flex-wrap gap-2'>
            <Link  to={`${apiBaseFrontUrl}/statistics/user/week/${user.uuid}`}>
                <Button label="weekly details for one user" icon="pi pi-user" className='pink-button' style={{color:"white",background:"#b31385",border:"1px solid #b31385"}}/>
            </Link>
            <Link  to={`${apiBaseFrontUrl}/statistics/user/month/${user.uuid}`}>
                <Button label="montly details for one user" icon="pi pi-user" className='pink-button' style={{color:"white",background:"#b31385",border:"1px solid #b31385"}}/>
            </Link>
            <Link  to={`${apiBaseFrontUrl}/statistics/user/year/${user.uuid}`}>
                <Button label="yearly details for one user" icon="pi pi-user" className='pink-button' style={{color:"white",background:"#b31385",border:"1px solid #b31385"}}/>
            </Link>
        </div>
    {user && (user.role==="manager" || user.role==="admin" ) &&
        <> 
        <div className='flex justify-content-around pb-2 flex-wrap gap-2'>
            <Link  to={`${apiBaseFrontUrl}/statistics/all/week/`}>
                <Button label="weekly details for all users" icon="pi pi-users" className='red-button' style={{color:"white",background:"#960000",border:"1px solid #960000"}}/>
            </Link>
            <Link  to={`${apiBaseFrontUrl}/statistics/all/month/`}>
                <Button label="montly details for all users" icon="pi pi-users" className='red-button' style={{color:"white",background:"#960000",border:"1px solid #960000"}}/>
            </Link>

            <Link  to={`${apiBaseFrontUrl}/statistics/all/year/`}>
                <Button label="yearly details for all users" icon="pi pi-users" className='red-button' style={{color:"white",background:"#960000",border:"1px solid #960000"}}/>
            </Link>
            
        </div>

        <div className='flex justify-content-around pb-2 flex-wrap gap-2'>
            <Link  to={`${apiBaseFrontUrl}/statistics/projectdetails/`}>
                <Button label="project details" icon="pi pi-briefcase" className='green-button' style={{color:"white",background:"#1db112",border:"1px solid #1db112"}}/>
            </Link>   
            {/* <Button label="montly project details" icon="pi pi-briefcase" className='green-button' style={{color:"white",background:"#1db112",border:"1px solid #1db112"}}/>
            <Button label="yearly project details" icon="pi pi-briefcase" className='green-button' style={{color:"white",background:"#1db112",border:"1px solid #1db112"}}/>
        */}
        </div>
        </>  
        
    }

    </div>
  )
}

export default StatisticsList