import React from 'react';
import { parseCSV, generateFakeBooks } from '../utils/csvUtils';

function CsvUploader({ onDataLoaded }) {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Only allow .csv files
      if (file.name.toLowerCase().endsWith('.csv')) {
        parseCSV(file, onDataLoaded);
      } else {
        alert('Please upload a .csv file only.');
        e.target.value = '';
      }
    }
  };

  const handleGenerate = () => {
    const data = generateFakeBooks();
    onDataLoaded(data);
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <input
        type="file"
        accept=".csv"
        onChange={handleFile}
        style={{ marginRight: 8 }}
      />
      <button onClick={handleGenerate} style={{ marginLeft: 8 }}>
        Generate Fake Books
      </button>
    </div>
  );
}

export default CsvUploader;
