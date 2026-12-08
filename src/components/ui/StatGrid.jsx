import React from 'react';

export function StatGrid({ items }){
  return (
    <div className="stat-row">
      {items.map((s, i) => (
        <div className="stat-card" key={i}>
          <div className="lbl">{s.label}</div>
          <div className="val" style={s.color ? { color: s.color } : {}}>{s.value}</div>
        </div>
      ))}
    </div>
  );
}
