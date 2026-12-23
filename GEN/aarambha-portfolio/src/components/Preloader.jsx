import { useState, useEffect } from 'react';

const Preloader = () => {
  const [progress, setProgress] = useState(0);
  const [isHidden, setIsHidden] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    // Start filling the loading bar slightly after component mounts
    const barTimer = setTimeout(() => {
      setProgress(100);
    }, 100);

    // Trigger the fade-out CSS transition
    const hideTimer = setTimeout(() => {
      setIsHidden(true);
    }, 1800);

    // Completely remove it from the DOM so you can click things underneath
    const removeTimer = setTimeout(() => {
      setIsRemoved(true);
    }, 2600);

    // Cleanup timers if the component unmounts early
    return () => {
      clearTimeout(barTimer);
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  // If the timer is done, don't render the HTML at all
  if (isRemoved) return null;

  return (
    <div id="preloader" className={isHidden ? 'preloader-hidden' : ''}>
      <div className="preloader-text">AARAMBHA</div>
      <div className="preloader-bar-container">
        <div 
          className="preloader-bar" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

// THIS is the line that fixes your error!
export default Preloader;