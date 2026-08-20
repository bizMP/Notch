//Components Imports
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import WeeklyCalendar from "../Components/WeeklyCalendar";
import WorkoutStatistics from "../Components/WorkoutStatistics";

//Assets Imports
import workoutsCompleted from "../Assets/workoutsCompleted.png";
import volumeLifted from "../Assets/volumeLifted.png";

//CSS
import "../CSS/Statistics.css";

function Statistics() {
    return(
        <div className="statisticsWrapper">
            <Header />

            <h2 className="sectionTitle">Statistics</h2>

            <div className="statisticsBoxes">
                <div className="statisticsBox">
                    <div className="statisticsBoxHead">
                        <div className="iconWrapper">
                            <img src={volumeLifted} alt="volume lifted" />
                        </div>

                        <p>Total Volume</p>
                    </div>

                    <h1>567 KG</h1>
                </div>

                <div className="statisticsBox">
                    <div className="statisticsBoxHead">
                        <div className="iconWrapper">
                            <img src={workoutsCompleted} alt="volume lifted" />
                        </div>

                        <p>Total Workouts</p>
                    </div>

                    <h1>12</h1>
                </div>

                <div className="statisticsBox">
                    <div className="statisticsBoxHead">
                        <div className="iconWrapper">
                            <img src={volumeLifted} alt="volume lifted" />
                        </div>

                        <p>Weekly Volume</p>
                    </div>

                    <h1>257 KG</h1>
                </div>

                <div className="statisticsBox">
                    <div className="statisticsBoxHead">
                        <div className="iconWrapper">
                            <img src={workoutsCompleted} alt="volume lifted" />
                        </div>

                        <p>Weekly Workouts</p>
                    </div>

                    <h1>5</h1>
                </div>
            </div>

            <WeeklyCalendar />

            <WorkoutStatistics />

            <Footer />
        </div>
    );
}

export default Statistics;