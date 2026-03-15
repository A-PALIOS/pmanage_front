import React ,{useEffect} from 'react'
import Layout from '../Layout'
import Navbar from '../../components/navbar'
import ErrorBoundary from '../../components/ErrorBoundary'
import MonthlyUserList from '../../components/statistic_components/monthlyUserList'

const MonthlyUserStatistics = () => {

  return (
    <>
    <Navbar/>
    <Layout>
      <ErrorBoundary>
        <MonthlyUserList/>
      </ErrorBoundary>
    </Layout>
    </>
  )
}

export default MonthlyUserStatistics