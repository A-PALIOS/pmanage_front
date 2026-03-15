import React,{useEffect} from 'react'
import Layout from '../Layout.jsx'
import ErrorBoundary from '../../components/ErrorBoundary.jsx'
import FormAddTeam from '../../components/team_components/FormAddTeam.jsx'
import Navbar from '../../components/navbar.jsx'
const AddTeam= () => {

  return (
    <>
    <Navbar/>
    <Layout>
        <ErrorBoundary>
            <FormAddTeam/>
        </ErrorBoundary>
    </Layout>
    </>
  )
}

export default AddTeam