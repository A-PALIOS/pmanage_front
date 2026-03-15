import React,{useEffect} from 'react'
import Layout from '../Layout.jsx'
import ErrorBoundary from '../../components/ErrorBoundary.jsx'
import FormAddTask from '../../components/task_components/FormAddTask.jsx'
import Navbar from '../../components/navbar.jsx'

const AddTask= () => {

  return (
    <>
    <Navbar/>
    <Layout>
        <ErrorBoundary>
            <FormAddTask/>
        </ErrorBoundary>
    </Layout>
    </>
  )
}

export default AddTask