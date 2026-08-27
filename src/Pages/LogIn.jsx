//Asset Imports
import logo from '../Assets/notchLogo.png';

//CSS
import '../CSS/LogIn.css';

//Router Link
import { Link, useNavigate } from 'react-router-dom';

//Supabase Client
import { supabase } from "../SupabaseClient.js";

//React Imports
import { useState } from 'react';

function LogIn() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState(null);

    const [loading, setLoading] = useState(false);

    async function handleLogIn(event) {
        event.preventDefault();
        setError(null);

        setLoading(true);

        const { data, error: logInError } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        })

        setLoading(false)

        if (logInError) {
            setError(logInError.message);
            return;
        }

        navigate("/dashboard");
    }

    return (
        <div className="logInWrapper">
            {/* Notch Logo */}
            <img src={logo} alt="Logo"></img>

            <h1>Welcome Back!</h1>

            <div className={error ? "errorBoxVisible" : "errorBoxHidden"}>
                <p>{error}</p>
            </div>

            {/* Log In Form */}
            <form onSubmit={handleLogIn}>
                <input type="text" placeholder="Email" onChange={(event) => setEmail(event.target.value)} value={email} />
                <input type="password" placeholder="Password" onChange={(event) => setPassword(event.target.value)} value={password} />

                <button type="submit" disabled={loading} className={loading ? "submitButtonDisabled" : "submitButtonEnabled"}>
                    {loading ? "Logging You In" : "Log In"}
                </button>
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