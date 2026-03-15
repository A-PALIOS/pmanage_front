import React ,{useEffect} from 'react'
import Layout from '../Layout'
import ErrorBoundary from '../../components/ErrorBoundary'
import Navbar from '../../components/navbar'
import FormEditTimesheet from '../../components/timesheet_components/FormEditTimesheet'

const EditTimesheets = () => {

  return (
    <>
    <Navbar/>
    <Layout>
        <ErrorBoundary>
            <FormEditTimesheet/>
        </ErrorBoundary>
    </Layout>
    </>
  )
}

export default EditTimesheets