import React ,{useEffect} from 'react'
import Layout from '../Layout'
import ErrorBoundary from '../../components/ErrorBoundary'
import Navbar from '../../components/navbar'
import TimesheetList from '../../components/timesheet_components/TimesheetList'

const Timesheets = () => {

  return (
    <>
    <Navbar/>
    <Layout>
        <ErrorBoundary>
            <TimesheetList/>
        </ErrorBoundary>
    </Layout>
    </>
  )
}

export default Timesheets