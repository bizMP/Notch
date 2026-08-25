//CSS
import "../CSS/Settings.css";

//Components Imports
import Header from "../Components/Header.jsx";
import Footer from "../Components/Footer.jsx";

function Settings() {
    return(
        <div className="settingsWrapper">
            <Header />

            <h2 className="sectionTitle margin-top-decrease">Profile Settings</h2>

            <div className="profileSettings">
                <div className="profileImage">
                    <img src="#" alt="Profile Image" />
                    <span className="iconWrapper">+</span>
                </div>

                <form>
                    <input type="text" placeholder="First Name"></input>
                    <input type="text" placeholder="Last Name"></input>
                    <input type="password" placeholder="Password"></input>

                    <button type="submit">Save Changes</button>
                </form>
            </div>

            <h2 className="sectionTitle">Metric System</h2>

            <div className="metricSystem">
                <button type="button" className="buttonActive">KG</button>
                <button type="button">LBS</button>
            </div>

            <h2 className="sectionTitle">Buy Me Coffee :)</h2>

            <div className="buyMeCoffee">
                <p>Every day I try to make the world a better place by developing free apps you would  normally have to pay a ton of money for.</p>
                <p>Regardless of my goal, these projects still cost me money.</p>
                <p>So any donation to help me keep up necessary software subscriptions (ex. server storage costs) means a ton to me.</p>
                <p>Thanks to everyone for donating :)</p>

                <button type="button">Donate Here :)</button>
            </div>

            <div className="logOut">
                <button type="button">Log Out</button>
            </div>

            <Footer />
        </div>
    );
}

export default Settings;