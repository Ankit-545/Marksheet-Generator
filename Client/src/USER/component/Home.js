import React from 'react';
import {  Outlet } from 'react-router-dom';
import Nav from './Nav';
import Sidenav from './Sidenav';



function Home() {

  return (
    
      <div className="flex flex-col h-screen">
        <Nav/>
        <div className="flex flex-1 overflow-hidden">
          <Sidenav/>
          <main className="flex-1 p-4">
            {/*<Outlet/>*/}
            <Outlet/>
          </main>
        </div>
      </div>
  
  );
}

export default Home;
