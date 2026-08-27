//Asset Imports
import logo from '../Assets/notchLogo.png';

//CSS
import '../CSS/SignUp.css';

//Router Link
import { Link, useNavigate } from 'react-router-dom';

//Supabase Client
import { supabase } from "../SupabaseClient.js";

//React Imports
import { useState } from 'react';

function SignUp() {

    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirmation, setPasswordConfirmation] = useState("");

    const [error, setError] = useState(null);

    const [loading, setLoading] = useState(false);

    async function handleSignUp(event) {
        event.preventDefault();
        setError(null);

        if (password !== passwordConfirmation) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        const { data, error: signUpError } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    first_name: firstName,
                    last_name: lastName,
                },
            },
        });

        setLoading(false);

        if (signUpError) {
            setError(signUpError.message);
            return;
        }

        navigate("/dashboard");
    }

    return (
        <div className="signUpWrapper">
            {/* Notch Logo */}
            <img src={logo} alt="Logo"></img>

            <h1>Welcome to Notch!</h1>

            <div className={error ? "errorBoxVisible" : "errorBoxHidden"}>
                <p>{error}</p>
            </div>

            {/* Sign Up Form */}
            <form onSubmit={handleSignUp}>
                <input type="text" placeholder="First Name" onChange={(event) => setFirstName(event.target.value)} value={firstName}/>
                <input type="text" placeholder="Last Name" onChange={(event) => setLastName(event.target.value)} value={lastName}/>
                <input type="text" placeholder="Email" onChange={(event) => setEmail(event.target.value)} value={email}/>
                <input type="password" placeholder="Password" onChange={(event) => setPassword(event.target.value)} value={password}/>
                <input type="password" placeholder="Confirm Password" onChange={(event) => setPasswordConfirmation(event.target.value)} value={passwordConfirmation}/>

                <button type="submit" disabled={loading} className={loading ? "submitButtonDisabled" : "submitButtonEnabled"}>
                    {loading ? "Signing You Up" : "Sign Up"}
                </button>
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