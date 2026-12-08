import React from 'react';

export function Progress({ label, pct, right, color }){
  return (
    <div className="st-progress">
      <div className="st-progress-top"><span>{label}</span><b>{right || `${pct}%`}</b></div>
      <div className="progress"><span style={{ width: `${pct}%`, background: color || 'var(--sky)' }} /></div>
    </div>
  );
}
