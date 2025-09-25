
import React, { useState } from 'react';
import Layout from './components/Layout';
import CsvUploader from './components/CsvUploader';
import CsvTable from './components/CsvTable';
import Controls from './components/Controls';
import './styles/App.css';

function App() {
  const [originalData, setOriginalData] = useState([]);
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [modifiedRows, setModifiedRows] = useState({});

  const handleDataLoaded = (rows) => {
    setOriginalData(rows);
    setData(rows);
    setModifiedRows({});
  };

  const handleReset = () => {
    setData(originalData);
    setModifiedRows({});
    setFilter('');
  };

  return (
    <Layout>
      <CsvUploader onDataLoaded={handleDataLoaded} />
      {data.length > 0 && (
        <>
          <Controls
            data={data}
            onReset={handleReset}
            filter={filter}
            setFilter={setFilter}
          />
          <CsvTable
            data={data}
            setData={setData}
            filter={filter}
            sortBy={sortBy}
            setSortBy={setSortBy}
            modifiedRows={modifiedRows}
            setModifiedRows={setModifiedRows}
          />
        </>
      )}
    </Layout>
  );
}

export default App;
