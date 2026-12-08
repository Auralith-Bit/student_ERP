import React from 'react';

export function Empty({ glyph = '🗂️', title = 'Nothing here yet', text = '' }){
  return (
    <div className="empty">
      <div className="glyph">{glyph}</div>
      <b>{title}</b>
      {text && <span>{text}</span>}
    </div>
  );
}
