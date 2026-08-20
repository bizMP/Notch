//Components Imports
import Header from "../Components/Header.jsx";
import Footer from "../Components/Footer.jsx";
import WorkoutTemplate from "../Components/WorkoutTemplate.jsx";

//CSS
import "../CSS/WorkoutTemplates.css";

function WorkoutTemplates() {
    return(
        <div className="workoutTemplatesWrapper">
            <Header />

            <div className="workoutTemplates">
                <h2 className="sectionTitle">Workout Templates</h2>
                <WorkoutTemplate />
            </div>

            <button className="createWorkoutTemplateBtn">Create Workout Template</button>

            <Footer />
        </div>
    );
}

export default WorkoutTemplates;