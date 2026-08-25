//Assets Imports
import logo from '../Assets/notchLogo.png';

//CSS
import '../CSS/SplashScreen.css';

function SplashScreen() {
    return (
        <div className="splashWrapper">
            <img src={logo} alt="Logo" className="splashLogo" />
        </div>
    );
}

export default SplashScreen;