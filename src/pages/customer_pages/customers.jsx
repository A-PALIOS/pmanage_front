import React ,{useEffect} from 'react'
import Layout from '../Layout'
import CustomerList from '../../components/customer_components/CustomerList'
import Navbar from '../../components/navbar'
import ErrorBoundary from '../../components/ErrorBoundary'

const Customers = () => {

  return (
    <>
    <Navbar/>
    <Layout>
      <ErrorBoundary>
        <CustomerList/>
      </ErrorBoundary>
    </Layout>
    </>
  )
}

export default Customers