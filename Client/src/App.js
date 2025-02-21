import React, { useState, useEffect } from 'react';
import './App.css';
import Home from './USER/component/Home';
import Direction from './USER/component/Direction';

function App() {
  const [isMobileView, setIsMobileView] = useState(false);
  const [showModal, setShowModal] = useState(true);

  useEffect(() => {
    // Function to check window size
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 1024); // Consider anything less than 1024px as mobile/tablet
    };

    // Add event listener to check for resize
    window.addEventListener('resize', handleResize);

    // Check the initial window size when component mounts
    handleResize();

    // Cleanup event listener on unmount
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const closeModal = () => {
    setShowModal(false); // Close modal when user clicks the button
  };

  return (
    <div className="App">
      {/* Show modal only on mobile/tablet screens */}
      {isMobileView && showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto">
            <h2 className="text-xl font-semibold text-center text-blue-600">
              This page is for Desktop view only
            </h2>
            <p className="mt-4 text-center text-gray-700">
              For the best experience, please use a desktop browser.
            </p>
            <div className="mt-4 text-center">
              <button
                onClick={closeModal}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Render your main content only for desktop */}
      {!isMobileView && (
        <Direction />
      )}
    </div>
  );
}

export default App;
