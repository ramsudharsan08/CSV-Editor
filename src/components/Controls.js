import React from 'react';
import '../styles/Controls.css';
import { exportCSV } from '../utils/csvUtils';
import { saveAs } from 'file-saver';

function Controls({ data, onReset, filter, setFilter }) {
  const handleDownload = () => {
    const blob = exportCSV(data);
    saveAs(blob, 'books-edited.csv');
  };

  return (
    <div className="controls-bar">
      <button onClick={handleDownload}>Download CSV</button>
      <button onClick={onReset}>Reset All Edits</button>
      <input
        type="text"
        placeholder="Filter by Title/Author/Genre"
        value={filter}
        onChange={e => setFilter(e.target.value)}
      />
    </div>
  );
}

export default Controls;
