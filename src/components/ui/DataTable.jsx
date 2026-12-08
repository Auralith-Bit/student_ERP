import React from 'react';

export function DataTable({ columns, rows, width }){
  return (
    <div className="table-wrap">
      <table style={{ minWidth: width || 600 }}>
        <thead>
          <tr>{columns.map((c, i) => <th key={i}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
