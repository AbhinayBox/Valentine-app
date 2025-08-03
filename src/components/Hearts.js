import React, { useEffect } from 'react';

const Hearts = () => {
  useEffect(() => {
    const interval = setInterval(() => {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.style.left = `${Math.random() * 100}%`;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 4000);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return null;
};

export default Hearts;
