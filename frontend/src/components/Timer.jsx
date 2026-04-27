import React, { useState, useEffect } from 'react';

function Timer() {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => setTime(t => t + 1), 1000);
    } else if (!isActive && time !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, time]);

  const toggle = () => setIsActive(!isActive);
  const reset = () => { setTime(0); setIsActive(false); };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div>
      <h2 style={{color: 'var(--accent-magenta)'}}>Custom Timer</h2>
      
      <div className="card" style={{textAlign: 'center', padding: '40px 20px'}}>
        <div className="timer-display">{formatTime(time)}</div>
        
        <div style={{display: 'flex', gap: '15px', justifyContent: 'center'}}>
          <button className="btn-primary" style={{width: 'auto', padding: '15px 30px'}} onClick={toggle}>
            {isActive ? 'PAUSE' : 'START'}
          </button>
          <button onClick={reset} style={{background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', padding: '15px 30px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'}}>
            RESET
          </button>
        </div>
      </div>

      <div className="card">
        <h3>Presets</h3>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px'}}>
          <button style={{background: 'rgba(255,255,255,0.05)', border: 'none', padding: '15px', borderRadius: '8px', color: 'var(--text-primary)', cursor: 'pointer'}}>
            Tabata<br/><span style={{color: 'var(--accent-cyan)', fontSize: '0.8rem'}}>20s Work / 10s Rest</span>
          </button>
          <button style={{background: 'rgba(255,255,255,0.05)', border: 'none', padding: '15px', borderRadius: '8px', color: 'var(--text-primary)', cursor: 'pointer'}}>
            HIIT<br/><span style={{color: 'var(--accent-cyan)', fontSize: '0.8rem'}}>40s Work / 20s Rest</span>
          </button>
        </div>
      </div>
    </div>
  );
}
export default Timer;
