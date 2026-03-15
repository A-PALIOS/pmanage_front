import React ,{useEffect} from 'react'
import Layout from '../Layout'
import ProjectList from '../../components/project_componenets/ProjectList'
import ErrorBoundary from '../../components/ErrorBoundary'
import Navbar from '../../components/navbar'

const Projects = () => {

  return (
    <>
    <Navbar/>
    <Layout>
        <ErrorBoundary>
            <ProjectList/>
        </ErrorBoundary>
    </Layout>
    </>
  )
}

export default Projects