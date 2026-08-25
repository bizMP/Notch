//Phosphor Icons Imports
import { InfoIcon } from "@phosphor-icons/react";

//CSS
import "../CSS/WorkoutTemplate.css";

//React Imports
import { useState } from "react";

function WorkoutTemplate() {

    const [showInfo, setShowInfo] = useState(false);

    return(
        <div className="workoutTemplateWrapper">
            <div className={`workoutTemplate ${showInfo ? '' : 'workoutTemplateRound'}`}>
                <h1>PUSH</h1>
                <InfoIcon size={45} onClick={() => setShowInfo(!showInfo)}/>
            </div>

            <div className={`workoutTemplateInfo ${showInfo ? 'showWorkoutTemplateInfo' : ''}`}>
                <div className="workoutTemplateInfo-content">
                    <table>
                        <thead>
                            <tr>
                                <th className="left-align">Exercise</th>
                                <th>Sets</th>
                                <th>PR</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Bench Press</td>
                                <td className="center-align">2</td>
                                <td className="center-align">74</td>
                            </tr>
                            <tr>
                                <td>Chest Flys</td>
                                <td className="center-align">2</td>
                                <td className="center-align">40</td>
                            </tr>
                            <tr>
                                <td>Tricep Extensions</td>
                                <td className="center-align">2</td>
                                <td className="center-align">35</td>
                            </tr>
                            <tr>
                                <td>Overhead Tricep Extensions</td>
                                <td className="center-align">2</td>
                                <td className="center-align">25</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default WorkoutTemplate;