import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (name.trim()) {
      const encodedName = encodeURIComponent(name);
      const encodedMsg = encodeURIComponent(message);
      navigate(`/proposal/${encodedName}?msg=${encodedMsg}`);
    }
  };

  return (
    <div className="container">
      <h1>Valentine's Day 💕</h1>
      <p>Enter her name:</p>
      <input
        type="text"
        placeholder="Her Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Your special message:</p>
      <textarea
        placeholder="Write something romantic..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={4}
      />
      <br />
      <button onClick={handleSubmit}>Next </button>
    </div>
  );
};

export default Home;
