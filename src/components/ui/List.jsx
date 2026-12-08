import React from 'react';
import { tagClass } from '../../lib/util.js';

export function List({ items }){
  return (
    <div className="list-plain">
      {items.map((it, i) => (
        <div className="list-row" key={i} style={it.onClick ? { cursor: 'pointer' } : undefined} onClick={it.onClick}>
          {it.icon && (
            <div className="ic-box" style={{ background: it.iconBg || 'var(--sky-light)', color: it.iconColor || 'var(--royal)', width: 38, height: 38 }}>
              {it.icon}
            </div>
          )}
          <div className="grow">
            <div className="t">{it.title}</div>
            {it.subtitle && <div className="s">{it.subtitle}</div>}
          </div>
          {it.tag && <span className={`chip ${it.tagClass || tagClass(it.tag)}`}>{it.tag}</span>}
        </div>
      ))}
    </div>
  );
}
