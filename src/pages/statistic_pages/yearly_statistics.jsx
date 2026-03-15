import React ,{useEffect} from 'react'
import Layout from '../Layout'
import Navbar from '../../components/navbar'
import ErrorBoundary from '../../components/ErrorBoundary'
import YearlyList from '../../components/statistic_components/yearlyList'

const YearlyStatistics = () => {

  return (
    <>
    <Navbar/>
    <Layout>
      <ErrorBoundary>
        <YearlyList/>
      </ErrorBoundary>
    </Layout>
    </>
  )
}

export default YearlyStatistics