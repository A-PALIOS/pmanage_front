import React, { useEffect, useState } from 'react';
import Layout from './Layout';
import Welcome from '../components/Welcome';
import '../../css/dashboard.css';
import { LogOut,reset } from '../features/auth_slice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import Timesheet from '../components/weekly_reports/timesheet';
import NewTimesheet from '../components/weekly_reports/newTimesheet';
import ErrorBoundary from '../components/ErrorBoundary';
import Navbar from '../components/navbar';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = () => {
    dispatch(LogOut()).then(() => {
        navigate("/");
    });
  };
  return (
    <>
    <Navbar/>
    <Layout>
      <ErrorBoundary>
        <Button onClick={handleLogout}>LOG OUT</Button>
        <Welcome />
      </ErrorBoundary>
    </Layout>
    </>
  );
  
};

export default Dashboard;
