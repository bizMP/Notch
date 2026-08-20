//Asset Imports
import logo from '../Assets/notchLogo.png';

//CSS
import '../CSS/SignUp.css';

//Router Link
import { Link } from 'react-router-dom';

function SignUp() {
    return (
        <div className="signUpWrapper">
            {/* Notch Logo */}
            <img src={logo} alt="Logo"></img>

            <h1>Welcome to Notch!</h1>

            {/* Sign Up Form */}
            <form>
                <input type="text" placeholder="First Name" />
                <input type="text" placeholder="Last Name" />
                <input type="text" placeholder="Email" />
                <input type="password" placeholder="Password" />
                <input type="password" placeholder="Confirm Password" />

                <button type="submit">Sign Up</button>
                {/* Temporary dev link */}
                <Link to="/dashboard">Dev: Go to Dashboard</Link>
            </form>

            {/* Log In Link */}
            <div className="logInTxt">
                <span className="link-span"></span>
                <p>Have an Account Already?</p>
                <span className="link-span"></span>
            </div>

            <div className="logInLink">
                <Link to="/">Log In Here</Link>
                <span className="link-underline"></span>
            </div>
        </div>
    );
}

export default SignUp;