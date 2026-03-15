import React ,{useEffect} from 'react'
import Layout from '../Layout'
import ErrorBoundary from '../../components/ErrorBoundary'
import TeamList from '../../components/team_components/TeamList'
import Navbar from '../../components/navbar'
import TeamProjectList from '../../components/team_components/TeamProjectList'

const Teams = () => {

  return (
    <>
    <Navbar/>
    <Layout>
        <ErrorBoundary>
            <TeamList/>
        </ErrorBoundary>
    </Layout>
    <Layout>
        <ErrorBoundary>
            <TeamProjectList/>
        </ErrorBoundary>
    </Layout>
    </>
  )
}

export default Teams