import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div style={{ display:'flex', minHeight:'calc(100vh - 68px)' }}>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div style={{ marginLeft:'var(--sidebar-w)', flex:1, padding:'2rem', minHeight:'calc(100vh - 68px)' }} className="main-content">
        <div className="d-flex d-md-none align-items-center gap-2 mb-3">
          <button className="btn btn-sm" onClick={() => setSidebarOpen(true)}
            style={{ borderRadius:8, border:'1.5px solid var(--border)', background:'var(--bg-card)', color:'var(--text)' }}>
            <i className="bi bi-list" />
          </button>
          <span style={{ fontWeight:600, color:'var(--text-muted)', fontSize:'0.875rem' }}>Menu</span>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
