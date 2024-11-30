import React from 'react';

function Courseadmin() {
  return (
    
      

      <main 
        className="flex-1 p-4 overflow-y-auto"
        style={{
          backgroundImage: 'url("https://kccollege.edu.in/wp-content/uploads/2021/06/HSNCU-Logo.svg")', // Replace with your background image URL
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundSize:'auto',
          backgroundRepeat:'no-repeat'
        }}
      >
        <h2 className="text-2xl text-black">Content Area</h2>
        <div className="space-y-4 bg-white bg-opacity-75 p-4 rounded-lg">
          {/* Sample content to enable scrolling */}
          {[...Array(50)].map((_, index) => (
            <p key={index}>This is content item {index + 1}.</p>
          ))}
        </div>
      </main>
    
  );
}

export default Courseadmin;
