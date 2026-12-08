import React from 'react';

export function KV({ rows }){
  return (
    <div className="kv" style={{ marginBottom: 16 }}>
      {rows.map((r, i) => (
        <div className="item" key={i}>
          <div className="k">{r.k}</div>
          <div className="v">{r.v}</div>
        </div>
      ))}
    </div>
  );
}
