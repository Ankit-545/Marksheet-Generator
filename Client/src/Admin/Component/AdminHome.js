import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminNav from './AdminNav';
import AdminSidenav from './AdminSidenav';

function AdminHome() {
  return (
    <div className="flex flex-col h-screen">
      {/* Sticky Navbar */}
      <div className="sticky top-0 z-10 bg-white shadow-md">
        <AdminNav />
      </div>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <AdminSidenav />

        {/* Main Content Area */}
        <main className="flex-1 p-4 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminHome;
