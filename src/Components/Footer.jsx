//Phosphor Icons
import { HouseIcon, ClipboardTextIcon, ChartLineUpIcon, UserCircleGearIcon } from '@phosphor-icons/react';

//CSS
import '../CSS/Footer.css';

//Router Link
import { NavLink } from 'react-router-dom';

function Footer() {
    return (
        <div className="footerWrapper">
            <NavLink to="/dashboard" className={({ isActive }) => `footerLink ${isActive ? 'footerLinkActive' : ''}`}>
                <HouseIcon size={30} />
            </NavLink>

            <NavLink to="/workoutTemplates" className={({ isActive }) => `footerLink ${isActive ? 'footerLinkActive' : ''}`}>
                <ClipboardTextIcon size={30}/>
            </NavLink>

            <NavLink to="/statistics" className={({ isActive }) => `footerLink ${isActive ? 'footerLinkActive' : ''}`}>
                <ChartLineUpIcon size={30}/>
            </NavLink>

            <NavLink to="/settings" className={({ isActive }) => `footerLink ${isActive ? 'footerLinkActive' : ''}`}>
                <UserCircleGearIcon size={30}/>
            </NavLink>
        </div>
    );
}

export default Footer;