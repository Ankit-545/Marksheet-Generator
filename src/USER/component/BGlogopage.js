import React from 'react';

function BGlogopage() {
  return (
    <div
      className="flex-1 p-4 overflow-y-auto"
      style={{
        backgroundImage: 'url("https://kccollege.edu.in/wp-content/uploads/2021/06/HSNCU-Logo.svg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative',
        height: '100vh', // Ensure it takes the full height
      }}
    >
      {/* Light overlay to slightly dim the background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.3)' // Less opaque overlay
      }} />
    </div>
  );
}

export default BGlogopage;
