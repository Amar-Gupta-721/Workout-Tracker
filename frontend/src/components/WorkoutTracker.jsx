import React, { useState, useEffect } from 'react';

function WorkoutTracker({ activeWorkout, endWorkout }) {
  const [sets, setSets] = useState([
    { id: 1, reps: 10, weight: 135, completed: false },
    { id: 2, reps: 8, weight: 145, completed: false },
    { id: 3, reps: 6, weight: 155, completed: false }
  ]);
  const [restTime, setRestTime] = useState(0);

  useEffect(() => {
    let interval = null;
    if (restTime > 0) {
      interval = setInterval(() => setRestTime(restTime - 1), 1000);
    } else if (restTime === 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [restTime]);

  if (!activeWorkout) {
    return (
      <div className="card" style={{textAlign: 'center'}}>
        <h2>No Active Workout</h2>
        <p style={{color: 'var(--text-secondary)'}}>Start a workout from the Dashboard to see it here.</p>
      </div>
    );
  }

  const toggleSet = (id) => {
    setSets(sets.map(s => {
      if (s.id === id) {
        if (!s.completed) setRestTime(5); // fast rest for demo purposes (5s instead of 60s)
        return { ...s, completed: !s.completed };
      }
      return s;
    }));
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
        <h2 style={{color: 'var(--accent-magenta)', margin: 0}}>Bench Press</h2>
        <button onClick={endWorkout} style={{background: 'transparent', border: '1px solid var(--accent-cyan)', color: 'var(--accent-cyan)', padding: '8px 15px', borderRadius: '8px', cursor: 'pointer'}}>Finish</button>
      </div>

      {restTime > 0 && (
        <div className="card" style={{textAlign: 'center', border: '1px solid var(--accent-cyan)', background: 'rgba(0, 243, 255, 0.05)'}}>
          <h3 style={{color: 'var(--text-secondary)', margin: 0}}>REST TIMER</h3>
          <div className="timer-display" style={{margin: '10px 0', fontSize: '3rem'}}>{formatTime(restTime)}</div>
          <button className="nav-btn" onClick={() => setRestTime(0)} style={{color: 'var(--text-primary)', margin: '0 auto'}}>Skip Rest</button>
        </div>
      )}

      <div className="card">
        <div style={{display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginBottom: '10px', fontSize: '0.9rem', padding: '0 10px'}}>
          <span style={{width: '40px'}}>SET</span>
          <span style={{width: '60px', textAlign: 'center'}}>LBS</span>
          <span style={{width: '60px', textAlign: 'center'}}>REPS</span>
          <span style={{width: '34px', textAlign: 'center'}}>✓</span>
        </div>
        
        {sets.map((set, i) => (
          <div key={set.id} className="set-row">
            <span style={{width: '40px', fontWeight: 'bold'}}>{i + 1}</span>
            <input type="number" className="set-input" defaultValue={set.weight} />
            <input type="number" className="set-input" defaultValue={set.reps} />
            <button 
              className={`checkbox-btn ${set.completed ? 'completed' : ''}`}
              onClick={() => toggleSet(set.id)}
            >
              ✓
            </button>
          </div>
        ))}
        
        <button style={{width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px dashed var(--border-color)', color: 'var(--text-secondary)', padding: '10px', borderRadius: '8px', marginTop: '15px', cursor: 'pointer'}}>+ Add Set</button>
      </div>
    </div>
  );
}
export default WorkoutTracker;
