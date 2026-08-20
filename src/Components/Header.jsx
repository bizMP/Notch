//CSS
import '../CSS/Header.css';

function Header() {
    return (
        <div className="headerWrapper">
            <div className="userProfile">
                <img src="#" alt="Profile Picture" className="profilePicture" />

                <div className="userGreeting">
                    <p className="greeting">Hello,</p>
                    <p className="username">John Doe</p>
                </div>
            </div>

            <button className="startWorkoutButton">Start New Workout</button>
        </div>
    );
}

export default Header;