import React,{useEffect} from 'react'
import Layout from '../Layout.jsx'
import FormAddCustomer from '../../components/customer_components/FormAddCustomer.jsx'
import Navbar from '../../components/navbar.jsx'
import ErrorBoundary from '../../components/ErrorBoundary.jsx'

const AddCustomer = () => {

  return (
    <>
    <Navbar/>
    <Layout>
      <ErrorBoundary>
        <FormAddCustomer/>
      </ErrorBoundary>
    </Layout>
    </>
  )
}

export default AddCustomer