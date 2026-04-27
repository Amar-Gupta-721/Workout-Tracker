import React from 'react';

function Dashboard({ startWorkout }) {
  return (
    <div>
      <h2 style={{color: 'var(--accent-cyan)'}}>Dashboard</h2>
      
      <div className="card" style={{textAlign: 'center'}}>
        <h3 style={{color: 'var(--text-secondary)'}}>Current Streak</h3>
        <div className="streak-display">12 <span style={{fontSize: '1rem', color: 'var(--text-secondary)'}}>days</span></div>
        <p>Keep it up! You're doing great.</p>
      </div>

      <div className="card">
        <h3>Last Routine: Push Day</h3>
        <p style={{color: 'var(--text-secondary)'}}>Bench Press, Overhead Press, Tricep Extensions</p>
        <button className="btn-primary" onClick={startWorkout} style={{marginTop: '15px'}}>
          QUICK START
        </button>
      </div>
    </div>
  );
}
export default Dashboard;
