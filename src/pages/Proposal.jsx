import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';

const Proposal = () => {
  const { name } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [hoverCount, setHoverCount] = useState(0);

  const searchParams = new URLSearchParams(location.search);
  const msg = searchParams.get('msg');

  const handleYes = () => {
    navigate('/yes');
  };

  const moveButton = (e) => {
    setHoverCount(hoverCount + 1);
    const btn = e.target;
    const x = Math.random() * 80;
    const y = Math.random() * 80;
    btn.style.position = 'absolute';
    btn.style.left = `${x}%`;
    btn.style.top = `${y}%`;
  };

  return (
    <div className="container">
      <h2>Dear {decodeURIComponent(name)} ���</h2>
      <p>{msg ? decodeURIComponent(msg) : 'You mean the world to me.'}</p>
      <h3>Will you be my Valentine? ���</h3>
      <div className="buttons">
        <button onClick={handleYes}>Yes ���</button>
        <button onMouseEnter={moveButton}>No ���‍♀️</button>
      </div>
    </div>
  );
};

export default Proposal;
