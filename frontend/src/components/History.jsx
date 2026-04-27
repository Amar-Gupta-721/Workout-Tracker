import React from 'react';

function History() {
  const historyData = [
    { id: 1, date: 'Today', title: 'Push Day', volume: '12,500 lbs', duration: '1h 15m' },
    { id: 2, date: 'Yesterday', title: 'Pull Day', volume: '14,200 lbs', duration: '1h 30m' },
    { id: 3, date: '3 Days Ago', title: 'Legs', volume: '18,000 lbs', duration: '1h 45m' },
  ];

  return (
    <div>
      <h2 style={{color: 'var(--accent-cyan)'}}>Workout History</h2>
      
      <div style={{marginTop: '30px', paddingLeft: '10px'}}>
        {historyData.map(item => (
          <div key={item.id} className="history-item">
            <div style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>{item.date}</div>
            <h3 style={{margin: '5px 0'}}>{item.title}</h3>
            <div style={{display: 'flex', gap: '20px', color: 'var(--text-secondary)', fontSize: '0.9rem'}}>
              <span>🏋️ Volume: <span style={{color: 'var(--text-primary)'}}>{item.volume}</span></span>
              <span>⏱️ Time: <span style={{color: 'var(--text-primary)'}}>{item.duration}</span></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default History;
