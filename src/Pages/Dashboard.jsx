//Components Import
import Header from '../Components/Header.jsx';
import WeeklyCalendar from '../Components/WeeklyCalendar.jsx';
import Footer from '../Components/Footer.jsx';

//Assets Import
import volumeLifted from '../Assets/volumeLifted.png';
import workoutsCompleted from '../Assets/workoutsCompleted.png';

//Phosphor Icons
import { ArrowRightIcon } from '@phosphor-icons/react';

//CSS
import '../CSS/Dashboard.css';

import { supabase } from "../SupabaseClient.js";

function Dashboard() {

    return (
        <div className="dashboardWrapper">
            <Header />
            
            <WeeklyCalendar />

            <div className="statsBoxes">
                {/* Total Volume Lifted Box */}
                <div className="statsBoxWrapper">
                    <div className="iconWrapper">
                        <img src={volumeLifted} alt="Volume Lifted" className="volumeLiftedIcon" />
                    </div>

                    <p>Total Volume</p>
                    <h1>567 KG</h1>

                    <button className="statsButton">
                        See More <ArrowRightIcon />
                    </button>
                </div>

                {/* Total Workouts Completed Box */}
                <div className="statsBoxWrapper">
                    <div className="iconWrapper">
                        <img src={workoutsCompleted} alt="Workouts Completed" className="workoutsCompletedIcon" />
                    </div>

                    <p>Total Workouts</p>
                    <h1>12</h1>

                    <button className="statsButton">
                        See More <ArrowRightIcon />
                    </button>
                </div>
            </div>

            <div className="quickActionsWrapper">
                <h2 className="sectionTitle">Quick Actions</h2>
                {/* Quick Actions Box */}
                <div className="quickActionsBoxWrapper">
                    <div className="quickAction">
                        <div className="quickActionIcon">
                            <p>+</p>
                        </div>

                        <p>Start Workout</p>
                    </div>

                    <div className="quickAction">
                        <div className="quickActionIcon">
                            <p>+</p>
                        </div>

                        <p>Create Template</p>
                    </div>

                    <div className="quickAction">
                        <div className="quickActionIcon">
                            <p>+</p>
                        </div>

                        <p>Add Exercise</p>
                    </div>

                    <div className="quickAction">
                        <div className="quickActionIcon">
                            <p>+</p>
                        </div>

                        <p>View Progress</p>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}

export default Dashboard;