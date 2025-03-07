import './Startcss.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function Startpage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Close the modal if clicked outside
  const handleOutsideClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <img
          src="https://cdn.iconscout.com/icon/premium/png-256-thumb/online-certificate-3343080-2845801.png"
          alt="Logo"
          className="logo"
        />
        <h1 className="university-name">Marksheet Generator</h1>
        
        {/* Link to open the modal */}
        <button onClick={openModal} className="login-button">Login</button>

        {/* Modal for login options */}
        {isModalOpen && (
          <div 
            onClick={handleOutsideClick}
            className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50"
          >
            <div className="bg-white p-6 rounded-lg shadow-lg w-80 text-center">
              <h2 className="text-2xl mb-4">Choose Login Option</h2>
              
              {/* Student login option */}
              <div className="mb-4">
                <Link to="/" className="text-white bg-green-500 px-4 py-2 rounded-lg inline-block">
                  Student Login
                </Link>
              </div>

              {/* Administrative login option */}
              <div>
                <Link to="/login" className="text-white bg-blue-500 px-4 py-2 rounded-lg inline-block">
                  Administrative Login
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Startpage;
