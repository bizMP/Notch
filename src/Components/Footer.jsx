//Phosphor Icons
import { HouseIcon, ClipboardTextIcon, ChartLineUpIcon, UserCircleGearIcon } from '@phosphor-icons/react';

//CSS
import '../CSS/Footer.css';

//Router Link
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <div className="footerWrapper">
            <Link to="/dashboard" className="footerLink">
                <HouseIcon size={30}/>
            </Link>

            <Link to="/workoutTemplates" className="footerLink">
                <ClipboardTextIcon size={30}/>
            </Link>

            <Link to="/statistics" className="footerLink">
                <ChartLineUpIcon size={30}/>
            </Link>

            <Link to="/settings" className="footerLink">
                <UserCircleGearIcon size={30}/>
            </Link>
        </div>
    );
}

export default Footer;