import React ,{useEffect} from 'react'
import Layout from '../Layout'
import Navbar from '../../components/navbar'
import ErrorBoundary from '../../components/ErrorBoundary'
import YearlyUserList from '../../components/statistic_components/yearlyUserList'

const YearlyUserStatistics = () => {

  return (
    <>
    <Navbar/>
    <Layout>
      <ErrorBoundary>
        <YearlyUserList/>
      </ErrorBoundary>
    </Layout>
    </>
  )
}

export default YearlyUserStatistics