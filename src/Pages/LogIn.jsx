//Asset Imports
import logo from '../Assets/notchLogo.png';

//CSS
import '../CSS/LogIn.css';

//Router Link
import { Link } from 'react-router-dom';

function LogIn() {
    return (
        <div className="logInWrapper">
            {/* Notch Logo */}
            <img src={logo} alt="Logo"></img>

            <h1>Welcome Back!</h1>

            {/* Log In Form */}
            <form>
                <input type="text" placeholder="Email" />
                <input type="password" placeholder="Password" />

                <button type="submit">Log In</button>
                {/* Temporary dev link */}
                <Link to="/dashboard">Dev: Go to Dashboard</Link>
            </form>

            {/* Sign Up Link */}
            <div className="signUpTxt">
                <span className="link-span"></span>
                <p>Don't Have an Account Yet?</p>
                <span className="link-span"></span>
            </div>

            <div className="signUpLink">
                <Link to="/signup">Sign Up Here</Link>                
                <span className="link-underline"></span>
            </div>
        </div>
    );
}

export default LogIn;