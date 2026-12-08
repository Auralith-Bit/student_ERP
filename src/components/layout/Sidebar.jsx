import React from 'react';
import { go } from '../../lib/router.js';
import { toast } from '../../lib/util.js';
import { APP_NAV } from '../../config/navigation.js';

export default function Sidebar({ view, open, onClose }){
  const [filter, setFilter] = React.useState('');
  const [openGroups, setOpenGroups] = React.useState(new Set(['academics']));
  const [openParents, setOpenParents] = React.useState(new Set());

  React.useEffect(() => {
    setOpenGroups(prev => {
      const next = new Set(prev);
      APP_NAV.forEach(group => {
        const items = group.items || [{ id: group.id }];
        if (items.some(item => item.id === view || (item.children || []).some(child => child.id === view))) {
          next.add(group.id);
        }
      });
      return next;
    });
    setOpenParents(prev => {
      const next = new Set(prev);
      APP_NAV.forEach(group => (group.items || []).forEach(item => {
        if (item.children && item.children.some(child => child.id === view)) next.add(item.id);
      }));
      return next;
    });
  }, [view]);

  const navigate = (id) => {
    go(id);
    onClose();
  };

  const q = filter.trim().toLowerCase();

  const visible = APP_NAV
    .map(group => {
      const matchesGroup = group.label.toLowerCase().includes(q);
      const items = q ? (group.items || []).filter(item => item.label.toLowerCase().includes(q)) : (group.items || []);
      return { group, items, matchesGroup };
    })
    .filter(({ group, items, matchesGroup }) => !q || items.length > 0 || (!group.items && matchesGroup));

  const toggleGroup = (id) => setOpenGroups(prev => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  const toggleParent = (id) => setOpenParents(prev => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div
        className="brand"
        onClick={() => navigate('sp-home')}
        role="button"
        tabIndex={0}
        title="Go to Home landing page"
        style={{ cursor: 'pointer' }}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate('sp-home'); } }}
      >
        <img src="/logo.png" alt="AuraTrack" className="brand-logo" />
        <div className="brand-text">
          <div className="name">AuraTrack</div>
          <div className="sub">Student Portal</div>
        </div>
      </div>
      <div className="nav-search">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
        <input placeholder="Search modules…" value={filter} onChange={e => setFilter(e.target.value)} />
      </div>
      <nav>
        {visible.map(({ group, items }) => {
          if (!group.items) {
            const active = view === group.id;
            return (
              <button
                key={group.id}
                type="button"
                className={`nav-root-item ${active ? 'active' : ''}`}
                onClick={() => navigate(group.id)}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-root-ic">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
                <span>{group.label}</span>
              </button>
            );
          }
          const isOpen = q ? true : openGroups.has(group.id);
          return (
            <div key={group.id} className={`nav-group ${isOpen ? 'open' : ''}`}>
              <button type="button" className="nav-group-btn" onClick={() => toggleGroup(group.id)}>
                <span>{group.label}</span>
                <span className="chev">›</span>
              </button>
              <div className="nav-items">
                {items.map(item => {
                  if (item.children){
                    return (
                      <div key={item.id} className="nav-parent">
                        <button type="button" className={`nav-item parent ${openParents.has(item.id) ? 'open' : ''}`} onClick={() => toggleParent(item.id)}>
                          <span>{item.label}</span>
                          <span className="chev">›</span>
                        </button>
                        <div className="nav-subitems">
                          {item.children.map(child => (
                            <button key={child.id} type="button" className={`nav-item ${view === child.id ? 'active' : ''}`} onClick={() => navigate(child.id)}>
                              <span>{child.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  return (
                    <button key={item.id} type="button" className={`nav-item ${view === item.id ? 'active' : ''}`} onClick={() => navigate(item.id)}>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>
      <div className="sidebar-foot">
        <button className="logout-btn" onClick={() => toast('Signed out — see you tomorrow!')}>Log out</button>
      </div>
    </aside>
  );
}
