import React, { useState } from 'react';

function ExerciseLibrary() {
  const [search, setSearch] = useState('');
  const exercises = [
    { id: 1, name: 'Bench Press', muscle: 'Chest', icon: '🏋️' },
    { id: 2, name: 'Squat', muscle: 'Legs', icon: '🦵' },
    { id: 3, name: 'Deadlift', muscle: 'Back', icon: '💪' },
    { id: 4, name: 'Pull Up', muscle: 'Back', icon: '💪' },
    { id: 5, name: 'Overhead Press', muscle: 'Shoulders', icon: '🏋️' }
  ];

  const filtered = exercises.filter(e => e.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h2 style={{color: 'var(--accent-cyan)'}}>Exercise Library</h2>
      
      <input 
        type="text" 
        className="library-search" 
        placeholder="Search exercises..." 
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
        {filtered.map(ex => (
          <div key={ex.id} className="exercise-item">
            <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
              <div style={{fontSize: '1.5rem'}}>{ex.icon}</div>
              <div>
                <div style={{fontWeight: 'bold', fontSize: '1.1rem'}}>{ex.name}</div>
                <div style={{color: 'var(--text-secondary)', fontSize: '0.8rem'}}>{ex.muscle}</div>
              </div>
            </div>
            <button style={{background: 'transparent', border: 'none', color: 'var(--accent-magenta)', fontSize: '1.5rem', cursor: 'pointer'}}>▶</button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default ExerciseLibrary;
