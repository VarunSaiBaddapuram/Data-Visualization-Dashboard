import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import './App.css';

import Header from './components/Header';
import Tabsrow from './components/Tabsrow';

const App = () => {
  const [mainData, setMainData] = useState([]);

  const getDataFromDB = useCallback(async () => {
    try {
      const { data } = await axios.get('http://localhost:4000/api/data/all');
      setMainData(data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }, []);

  useEffect(() => {
    getDataFromDB();
  }, [getDataFromDB]);

  useEffect(() => {
    console.log('Number of records:', mainData.length);
  }, [mainData]);

  return (
    <div className="app-container">
      <Header />
      <Tabsrow data={mainData} setMainData={setMainData} />
    </div>
  );
};

export default App;
