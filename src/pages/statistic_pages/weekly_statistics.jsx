import React ,{useEffect} from 'react'
import Layout from '../Layout'
import Navbar from '../../components/navbar'
import ErrorBoundary from '../../components/ErrorBoundary'
import WeeklyList from '../../components/statistic_components/weeklyList'

const WeeklyStatistics = () => {

  return (
    <>
    <Navbar/>
    <Layout>
      <ErrorBoundary>
        <WeeklyList/>
      </ErrorBoundary>
    </Layout>
    </>
  )
}

export default WeeklyStatistics