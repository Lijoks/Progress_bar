import { useState, useEffect } from 'react';
import './ProgressBar.css';

const ProgressBar = () => {
  const [percent, setPercent] = useState(0);
  const [status, setStatus] = useState('Loading');

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []); // runs once on mount

  useEffect(() => {
    setStatus(percent === 100 ? 'Complete' : 'Loading');
  }, [percent]); // updates status label

  return (
    <div className="progress-container">
      <div
        className="progress-bar"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{ width: `${percent}%` }}
      >
        {percent > 0 && `${percent}%`}
      </div>
      <p className="progress-status">{status}</p>
    </div>
  );
};

export default ProgressBar;