import React,{useEffect} from 'react'
import Layout from '../Layout.jsx'
import FormAddProject from '../../components/project_componenets/FormAddProject.jsx'
import ErrorBoundary from '../../components/ErrorBoundary.jsx'
import Navbar from '../../components/navbar.jsx'

const AddProject= () => {

  return (
    <>
    <Navbar/>
    <Layout>
        <ErrorBoundary>
            <FormAddProject/>
        </ErrorBoundary>
    </Layout>
    </>
  )
}

export default AddProject