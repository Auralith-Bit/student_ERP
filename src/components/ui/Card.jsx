import React from 'react';

export function Card({ title, action, children, className = '' }){
  return (
    <div className={`card ${className}`}>
      {title && (
        <div className="card-head">
          <h3>{title}</h3>
          {action}
        </div>
      )}
      <div className="card-body">{children}</div>
    </div>
  );
}
