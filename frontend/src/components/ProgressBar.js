import React, { useState, useEffect } from 'react';

function ProgressBar({ duration }) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prevProgress => prevProgress > 0 ? prevProgress - 100 / duration : 0);
    }, 1000);

    return () => clearInterval(interval);
  }, [duration]);

  return (
    <div style={{ width: '100%', backgroundColor: '#ddd' }}>
      <div style={{
        height: '24px',
        width: `${progress}%`,
        backgroundColor: 'green'
      }}>
      </div>
    </div>
  );
}

export default ProgressBar;
