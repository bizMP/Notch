//Router Import
import { BrowserRouter, Routes, Route } from 'react-router-dom';

//Page Imports
import LogIn from './Pages/LogIn.jsx';
import SignUp from './Pages/SignUp.jsx';
import Dashboard from './Pages/Dashboard.jsx';
import WorkoutTemplates from './Pages/WorkoutTemplates.jsx';
import Statistics from './Pages/Statistics.jsx';
import Settings from './Pages/Settings.jsx';

//Components Imports
import SplashScreen from './Components/SplashScreen.jsx';

//React Imports
import { useState, useEffect } from 'react';

function App() {

  //Splash Screen Functionality
  const [showSplash, setShowSplash] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setShowSplash(false), 1300); // total splash duration
        return () => clearTimeout(timer);
    }, []);

    if (showSplash) {
        return <SplashScreen />;
    }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LogIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/workoutTemplates" element={<WorkoutTemplates />} />
        <Route path="/statistics" element={<Statistics />} />
        <Route path="settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
