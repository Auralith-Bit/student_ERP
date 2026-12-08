import React from 'react';
import { go } from '../../lib/router.js';
import { initials } from '../../lib/util.js';
import { getProfile } from '../../lib/portalState.js';
import { LABELS, GROUPS } from '../../config/navigation.js';

export default function Topbar({ view, onOpenSidebar }){
  const profile = getProfile();

  return (
    <header className="topbar">
      <button className="hamburger" aria-label="Menu" onClick={onOpenSidebar}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
      </button>
      <div>
        <div className="crumb">
          <button
            type="button"
            className="crumb-home-btn"
            onClick={() => go('sp-home')}
            title="Go to Home landing page"
          >
            Home
          </button>
          {view !== 'sp-home' && (
            <>
              <span className="crumb-sep">/</span>
              <b>{GROUPS[view] || 'Student Portal'}</b>
              <span className="crumb-sep">/</span>
              <span>{LABELS[view] || view}</span>
            </>
          )}
        </div>
        <h1 className="page-title">{LABELS[view] || 'Home'}</h1>
      </div>
      <div className="topbar-right">
        <div className="profile-chip" onClick={() => go('sp-switch-profile')}>
          <div className="avatar">{initials(profile.name)}</div>
          <div className="who"><div className="n">{profile.name}</div><div className="r">{profile.cls} - {profile.sec}</div></div>
        </div>
      </div>
    </header>
  );
}
