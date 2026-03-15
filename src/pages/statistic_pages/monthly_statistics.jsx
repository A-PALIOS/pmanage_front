import React ,{useEffect} from 'react'
import Layout from '../Layout'
import Navbar from '../../components/navbar'
import ErrorBoundary from '../../components/ErrorBoundary'
import MonthlyList from '../../components/statistic_components/monthlyList'

const MonthlyStatistics = () => {

  return (
    <>
    <Navbar/>
    <Layout>
      <ErrorBoundary>
        <MonthlyList/>
      </ErrorBoundary>
    </Layout>
    </>
  )
}

export default MonthlyStatistics