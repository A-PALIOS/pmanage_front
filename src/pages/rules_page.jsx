import React, { useEffect, useState } from 'react';
import Layout from './Layout';
import ErrorBoundary from '../components/ErrorBoundary';
import Navbar from '../components/navbar';
import Rules from '../components/rules';

const RulesPage = () => {

  return (
    <>
    <Navbar/>
    <Layout>
      <ErrorBoundary>
        <Rules/>
      </ErrorBoundary>
    </Layout>
    </>
  );
  
};

export default RulesPage;
