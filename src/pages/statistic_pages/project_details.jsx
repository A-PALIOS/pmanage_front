import React ,{useEffect,useState} from 'react'
import Layout from '../Layout'
import Navbar from '../../components/navbar'
import ErrorBoundary from '../../components/ErrorBoundary'
import { createContext,useContext } from 'react'
import ProjectSelection from '../../components/statistic_components/project_selection'
import ProjectDetailsList from '../../components/statistic_components/ProjectDetailsList'
import ProjectYearsChart from '../../components/statistic_components/projectYearsChart'


export const ProjectContext = createContext();

const ProjectDetails = () => {
        const [project_id, setProjectId] = useState(null);
        const [years, setYears] = useState(null);


  return (
    <>
    <Navbar/>
    <ProjectContext.Provider value={{ project_id, setProjectId ,years ,setYears}}>
        <Layout>
        <ErrorBoundary>
            <ProjectSelection/>
        </ErrorBoundary>
        </Layout>
        <Layout>
        <ErrorBoundary>
            <ProjectDetailsList/>
        </ErrorBoundary>
        </Layout>
        
        <ProjectYearsChart/>
        
    </ProjectContext.Provider >

    </>
  )
}

export default ProjectDetails