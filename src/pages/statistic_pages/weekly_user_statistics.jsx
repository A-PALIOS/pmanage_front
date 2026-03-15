import React ,{useEffect} from 'react'
import Layout from '../Layout'
import Navbar from '../../components/navbar'
import ErrorBoundary from '../../components/ErrorBoundary'
import WeeklyUserList from '../../components/statistic_components/weeklyUserList'

const WeeklyUserStatistics = () => {

  return (
    <>
    <Navbar/>
    <Layout>
      <ErrorBoundary>
        <WeeklyUserList/>
      </ErrorBoundary>
    </Layout>
    </>
  )
}

export default WeeklyUserStatistics