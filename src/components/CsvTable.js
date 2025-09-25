import React, { useMemo, useState } from 'react';
import Pagination from './Pagination';
import '../styles/Table.css';

function CsvTable({
  data,
  setData,
  filter,
  sortBy,
  setSortBy,
  modifiedRows,
  setModifiedRows,
}) {
    const columns = ['Title', 'Author', 'Genre', 'PublishedYear', 'ISBN'];
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(50);

    // Filtering
    const filteredData = useMemo(() => {
      if (!filter) return data;
      const f = filter.toLowerCase();
      return data.filter(
        row =>
          row.Title?.toLowerCase().includes(f) ||
          row.Author?.toLowerCase().includes(f) ||
          row.Genre?.toLowerCase().includes(f)
      );
    }, [data, filter]);

    // Sorting
    const sortedData = useMemo(() => {
      if (!sortBy) return filteredData;
      return [...filteredData].sort((a, b) => {
        if (sortBy === 'PublishedYear') {
          return Number(a.PublishedYear) - Number(b.PublishedYear);
        }
        return String(a[sortBy]).localeCompare(String(b[sortBy]));
      });
    }, [filteredData, sortBy]);

    // Pagination
    const totalPages = Math.max(1, Math.ceil(sortedData.length / rowsPerPage));
    const pagedData = sortedData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

    // Editing
    const handleEdit = (rowIdx, col) => e => {
      const value = e.target.value;
      // Find the correct index in the full data array
      const filteredSortedData = sortedData;
      const pageIdx = (currentPage - 1) * rowsPerPage + rowIdx;
      const rowObj = filteredSortedData[pageIdx];
      const globalIdx = data.indexOf(rowObj);
      if (globalIdx === -1) return;
      const newData = [...data];
      newData[globalIdx][col] = value;
      setData(newData);
      setModifiedRows({ ...modifiedRows, [globalIdx]: true });
    };

    const handlePageChange = (page) => {
      if (page < 1 || page > totalPages) return;
      setCurrentPage(page);
    };

    const handleRowsPerPageChange = (e) => {
      setRowsPerPage(Number(e.target.value));
      setCurrentPage(1);
    };

    // Loading feedback (must be after hooks)
    if (!data || data.length === 0) {
      return <div className="table-container"><div className="text-center py-8">Loading or no data available...</div></div>;
    }

    return (
      <div className="table-container">
        <div className="table-controls">
          <label>
            Rows per page:
            <select value={rowsPerPage} onChange={handleRowsPerPageChange} className="select-spacing">
              {[10, 25, 50, 100, 250, 500].map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center justify-between mb-2">
          <div className="text-sm text-gray-700">
            Rows: <span className="font-bold">{sortedData.length}</span>
          </div>
          <div className="text-sm text-gray-700">
            Page: <span className="font-bold">{currentPage}</span> / <span className="font-bold">{totalPages}</span>
          </div>
        </div>
        <table className="csv-table w-full text-sm">
          <thead>
            <tr>
              {columns.map(col => (
                <th
                  key={col}
                  onClick={() => setSortBy(col)}
                  className="cursor-pointer select-none"
                  title={`Sort by ${col}`}
                >
                  {col} {sortBy === col ? '▲' : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pagedData.map((row, idx) => {
              const globalIdx = (currentPage - 1) * rowsPerPage + idx;
              const isModified = !!modifiedRows[globalIdx];
              return (
                <tr
                  key={idx}
                  className={isModified ? 'modified-row' : ''}
                >
                  {columns.map(col => (
                    <td
                      key={col}
                      className={isModified ? 'modified-cell' : ''}
                    >
                      <input
                        value={row[col] || ''}
                        onChange={handleEdit(idx, col)}
                        className="w-full bg-transparent border-none outline-none px-1 py-0.5"
                      />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
        <div className="table-info text-center text-xs text-gray-500 mt-2">
          Showing {pagedData.length} rows (Page {currentPage} of {totalPages})
        </div>
      </div>
    );
  }

export default CsvTable;
