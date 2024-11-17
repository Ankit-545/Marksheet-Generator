import './Startcss.css';
import Login from './Login';
import { Link } from 'react-router-dom';
function Startpage() {

  return (
    <div className="login-container">
      <div className="login-box">
        <img src="https://kccollege.edu.in/wp-content/uploads/2021/06/HSNCU-Logo.svg" alt="HSNC University Logo" className="logo" />
        <h1 className="university-name">HSNC UNIVERSITY</h1>
        <Link to="login" className="login-button">Login</Link>
       {/*  <button className="login-button" >Login</button> */}
      </div>
    </div>
  );
}

export default Startpage;
