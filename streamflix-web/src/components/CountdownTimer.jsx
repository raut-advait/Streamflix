import { useState, useEffect } from 'react';
import './CountdownTimer.css';

const CountdownTimer = ({ targetDate, targetTime }) => {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const target = new Date(`${targetDate}T${targetTime}:00`);
      const now = new Date();
      const difference = target - now;

      if (difference <= 0) {
        return { status: 'live', text: 'Live Now' };
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      // Less than 1 hour = Starting Soon
      if (hours === 0) {
        return {
          status: 'soon',
          text: 'Starting Soon',
          time: `${minutes}m ${seconds}s`
        };
      }

      // Less than 24 hours
      if (hours < 24) {
        return {
          status: 'countdown',
          text: 'Starting in',
          time: `${hours}h ${minutes}m`
        };
      }

      // More than 24 hours - show days
      const days = Math.floor(hours / 24);
      const remainingHours = hours % 24;
      return {
        status: 'countdown',
        text: 'Starting in',
        time: `${days}d ${remainingHours}h`
      };
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    // Update every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, targetTime]);

  if (!timeLeft) return null;

  if (timeLeft.status === 'live') {
    return (
      <div className="countdown-timer live">
        <span className="pulse-dot"></span>
        {timeLeft.text}
      </div>
    );
  }

  if (timeLeft.status === 'soon') {
    return (
      <div className="countdown-timer soon">
        <span className="pulse-dot"></span>
        {timeLeft.text}
        {timeLeft.time && <span className="countdown-time"> • {timeLeft.time}</span>}
      </div>
    );
  }

  return (
    <div className="countdown-timer countdown">
      {timeLeft.text}
      <span className="countdown-time">{timeLeft.time}</span>
    </div>
  );
};

export default CountdownTimer;
