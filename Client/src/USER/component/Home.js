import React from 'react';
import { Outlet } from 'react-router-dom';
import Nav from './Nav';

function Home() {
  return (
    <>
      <div className="flex flex-col h-screen">
        {/* Sticky Nav */}
        <div className="sticky top-0 z-20 bg-white shadow-md">
        <Nav showAddStudent={true} showAddSyllabus={true} showAddMarksheet={true} />
        </div>

        <main className="flex-1 p-4 overflow-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile View Message */}
      <div className="lg:hidden flex-1 flex items-center justify-center">
        <p className="text-center text-xl">
          This application is only available on desktop.
        </p>
      </div>
    </>
  );
}

export default Home;
