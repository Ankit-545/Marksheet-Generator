import React from 'react';
import {  Outlet } from 'react-router-dom';
import AdminNav from './AdminNav';
import AdminSidenav from './AdminSidenav';




function AdminHome() {

  return (
    
      <div className="flex flex-col h-screen">
        <AdminNav/>
        <div className="flex flex-1 overflow-hidden">
          <AdminSidenav/>
          <main className="flex-1 p-4">
            {/*<Outlet/>*/}
            <Outlet/>
          </main>
        </div>
      </div>
  
  );
}

export default AdminHome;
