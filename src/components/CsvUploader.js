import React from 'react';
import { parseCSV, generateFakeBooks } from '../utils/csvUtils';

function CsvUploader({ onDataLoaded }) {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      parseCSV(file, onDataLoaded);
    }
  };

  const handleGenerate = () => {
    const data = generateFakeBooks();
    onDataLoaded(data);
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <button onClick={handleGenerate} style={{ marginLeft: 8 }}>
        Generate Fake Books
      </button>
    </div>
  );
}

export default CsvUploader;
