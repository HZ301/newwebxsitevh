import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

const LoadingScreen = ({ onLoadingComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        onLoadingComplete();
      }, 800);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  return (
    <div className={`loading-screen ${!isVisible ? 'fade-out' : ''}`}>
      <div className="loading-content">
        <div className="infinity-container">
          <div className="infinity-loop">
            <div className="infinity-path">
              <div className="moving-highlight"></div>
            </div>
          </div>
        </div>
        
        <div className="tagline-container">
          <div className="tagline">
            <span className="word word-1">imagine</span>
            <span className="dot">.</span>
            <span className="word word-2">innovate</span>
            <span className="dot">.</span>
            <span className="word word-3">inspire</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;