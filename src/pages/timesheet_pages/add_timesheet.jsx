import React ,{useEffect} from 'react'
import Layout from '../Layout'
import ErrorBoundary from '../../components/ErrorBoundary'
import Navbar from '../../components/navbar'
import FormAddTimesheet from '../../components/timesheet_components/FormAddTimesheet'

const AddTimesheets = () => {

  return (
    <>
    <Navbar/>
    <Layout>
        <ErrorBoundary>
            <FormAddTimesheet/>
        </ErrorBoundary>
    </Layout>
    </>
  )
}

export default AddTimesheets