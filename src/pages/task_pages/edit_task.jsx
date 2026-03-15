import React,{useEffect} from 'react'
import Layout from '../Layout.jsx'
import ErrorBoundary from '../../components/ErrorBoundary.jsx'
import FormEditTask from '../../components/task_components/FormEditTask.jsx'
import Navbar from '../../components/navbar.jsx'

const EditTask= () => {

  return (
    <>
    <Navbar/>
    <Layout>
        <ErrorBoundary>
            <FormEditTask/>
        </ErrorBoundary>
    </Layout>
    </>
  )
}

export default EditTask