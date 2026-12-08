import React from 'react';

export default function AppLayout({ sidebarOpen, onCloseSidebar, sidebar, topbar, children }){
  return (
    <div className="app">
      <div className={`backdrop ${sidebarOpen ? 'show' : ''}`} onClick={onCloseSidebar}></div>
      {sidebar}
      <div>
        {topbar}
        <main className="content" id="content">
          {children}
        </main>
      </div>
      <div id="toastHost" className="toast-host"></div>
    </div>
  );
}
