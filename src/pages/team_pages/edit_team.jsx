import React ,{useEffect} from 'react'
import Layout from '../Layout'
import ErrorBoundary from '../../components/ErrorBoundary'
import FormEditTeam from '../../components/team_components/FormEditTeam'
import Navbar from '../../components/navbar'

const EditTeam = () => {

  return (
    <>
    <Navbar/>
    <Layout>
        <ErrorBoundary>
            <FormEditTeam/>
        </ErrorBoundary>
    </Layout>
    </>
  )
}

export default EditTeam