import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import WorkoutTracker from './components/WorkoutTracker';
import History from './components/History';
import Timer from './components/Timer';
import ExerciseLibrary from './components/ExerciseLibrary';
import './index.css';

function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [activeWorkout, setActiveWorkout] = useState(null);

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard startWorkout={() => {
            setActiveWorkout({ id: 1, startTime: new Date(), sets: [] });
            setCurrentTab('tracker');
        }} />;
      case 'tracker':
        return <WorkoutTracker activeWorkout={activeWorkout} endWorkout={() => {
            setActiveWorkout(null);
            setCurrentTab('dashboard');
        }} />;
      case 'history':
        return <History />;
      case 'timer':
        return <Timer />;
      case 'library':
        return <ExerciseLibrary />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>LUX FIT</h1>
      </header>
      
      <main className="main-content">
        {renderContent()}
      </main>

      <nav className="bottom-nav">
        <button className={`nav-btn ${currentTab === 'dashboard' ? 'active' : ''}`} onClick={() => setCurrentTab('dashboard')}>
          <span style={{ fontSize: '1.5rem' }}>🏠</span>
          <span>Home</span>
        </button>
        <button className={`nav-btn ${currentTab === 'tracker' ? 'active' : ''}`} onClick={() => setCurrentTab('tracker')}>
          <span style={{ fontSize: '1.5rem' }}>💪</span>
          <span>Workout</span>
        </button>
        <button className={`nav-btn ${currentTab === 'history' ? 'active' : ''}`} onClick={() => setCurrentTab('history')}>
          <span style={{ fontSize: '1.5rem' }}>📅</span>
          <span>History</span>
        </button>
        <button className={`nav-btn ${currentTab === 'timer' ? 'active' : ''}`} onClick={() => setCurrentTab('timer')}>
          <span style={{ fontSize: '1.5rem' }}>⏱️</span>
          <span>Timer</span>
        </button>
        <button className={`nav-btn ${currentTab === 'library' ? 'active' : ''}`} onClick={() => setCurrentTab('library')}>
          <span style={{ fontSize: '1.5rem' }}>📚</span>
          <span>Library</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
