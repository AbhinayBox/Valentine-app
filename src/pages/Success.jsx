import React from 'react';
import Hearts from '../components/Hearts';
import loveStoryImage from '../love_story_message.png';
const Success = () => {
  return (
    <div className="container">
      <Hearts />
      <h1>Yay! She said YES ���</h1>
      <p>Let the love story begin... ���</p>
      <img
        src={loveStoryImage}
        alt="Love"
        style={{ width: '300px', marginTop: '20px', borderRadius: '10px' }}
      />
    </div>
  );
};

export default Success;
