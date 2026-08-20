//Phosphor Icons
import { InfoIcon, DotOutlineIcon } from "@phosphor-icons/react";

//CSS
import "../CSS/WorkoutStatistics.css";

function WorkoutStatistics() {
    return(
        <div className="workoutStatisticsWrapper">
            <div className="workoutStatistics">
                <div className="workoutNameDate">
                    <p>Monday, 17.08.2026</p>
                    <h1>PUSH</h1>
                </div>
                <InfoIcon size={45} />
            </div>

            <div className="workoutStatisticsInfo">
                <table>
                    <thead>
                        <tr>
                            <th>Exercise</th>
                            <th>Volume</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td className="center-align">Bench Press</td>
                            <td className="center-align">84</td>
                        </tr>
                        <tr>
                            <td className="center-align">Chest Flys</td>
                            <td className="center-align">45</td>
                        </tr>
                        <tr>
                            <td className="center-align">Tricep Extensions</td>
                            <td className="center-align">35</td>
                        </tr>
                        <tr>
                            <td className="center-align">Overhead Tricep Extensions</td>
                            <td className="center-align">60</td>
                        </tr>
                        <tr>
                            <td className="center-align border-top-true">4</td>
                            <td className="center-align border-top-true">173 KG</td>
                        </tr>
                    </tbody>
                </table>

                <div className="page-dots">
                    <DotOutlineIcon size={45}/>
                    <DotOutlineIcon size={45}/>
                    <DotOutlineIcon size={45}/>
                </div>
            </div>
        </div>
    );
}

export default WorkoutStatistics;