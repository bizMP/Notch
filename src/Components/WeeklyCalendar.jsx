//CSS
import "../CSS/WeeklyCalendar.css";

function WeeklyCalendar() {
    return (
        <div className="weeklyCalendarWrapper">
            <button className="weekDay today">M</button>
            <button className="weekDay">T</button>
            <button className="weekDay">W</button>
            <button className="weekDay">T</button>
            <button className="weekDay">F</button>
            <button className="weekDay">S</button>
            <button className="weekDay">S</button>
        </div>
    );
}

export default WeeklyCalendar;