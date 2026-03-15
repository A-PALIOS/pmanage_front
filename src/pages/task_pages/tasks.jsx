import React ,{useEffect} from 'react'
import Layout from '../Layout'
import ErrorBoundary from '../../components/ErrorBoundary'
import TaskList from '../../components/task_components/TaskList'
import Navbar from '../../components/navbar'

const Tasks = () => {

  return (
    <>
    <Navbar/>
    <Layout>
        <ErrorBoundary>
            <TaskList/>
        </ErrorBoundary>
    </Layout>
    </>
  )
}

export default Tasks