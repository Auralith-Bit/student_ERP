import React from 'react';

export function Toggle({ checked, onChange, label, sub }){
  return (
    <div className="st-row">
      <div>
        <div className="t">{label}</div>
        {sub && <div className="s">{sub}</div>}
      </div>
      <button type="button" className={`st-toggle ${checked ? 'on' : ''}`} onClick={() => onChange(!checked)}>
        <span className="st-dot" />
      </button>
    </div>
  );
}
