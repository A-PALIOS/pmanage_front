import React,{useEffect} from 'react'
import Layout from '../Layout.jsx'
import ErrorBoundary from '../../components/ErrorBoundary.jsx'
import FormEditProject from '../../components/project_componenets/FormEditProject.jsx'
import Navbar from '../../components/navbar.jsx'


const EditProject= () => {

  return (
    <>
    <Navbar/>
    <Layout>
        <ErrorBoundary>
            <FormEditProject/>
        </ErrorBoundary>
    </Layout>
    </>
  )
}

export default EditProject