import React,{useEffect} from 'react'
import Layout from '../Layout.jsx'
import FormEditCustomer from '../../components/customer_components/FormEditCustomer.jsx'
import Navbar from '../../components/navbar.jsx'
import ErrorBoundary from '../../components/ErrorBoundary.jsx'

const EditCustomer = () => {

  return (
    <>
    <Navbar/>
    <Layout>
      <ErrorBoundary>
        <FormEditCustomer/>
      </ErrorBoundary>
    </Layout>
    </>
  )
}

export default EditCustomer