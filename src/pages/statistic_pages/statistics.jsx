import React ,{useEffect} from 'react'
import Layout from '../Layout'
import Navbar from '../../components/navbar'
import ErrorBoundary from '../../components/ErrorBoundary'
import StatisticsList from '../../components/statistic_components/statisticsList'

const Statistics = () => {

  return (
    <>
    <Navbar/>
    <Layout>
      <ErrorBoundary>
        <StatisticsList/>
      </ErrorBoundary>
    </Layout>
    </>
  )
}

export default Statistics