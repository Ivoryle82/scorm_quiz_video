import React, { useRef, useState } from 'react';
import passwordsVideo from '../media/passwords.mp4';

export default function VideoPlayer({ onComplete }) {
  const videoRef = useRef();
  const [watched, setWatched] = useState(false);

  const handleEnded = () => {
    setWatched(true);
    if (typeof onComplete === 'function') {
      onComplete();
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <video
        ref={videoRef}
        width="100%"
        controls
        onEnded={handleEnded}
        style={{
          border: '2px solid #a2ff00',
          borderRadius: '12px',
          boxShadow: '0 0 20px rgba(162,255,0,0.5)',
        }}
      >
        <source src={passwordsVideo} type="video/mp4" />
        Your browser does not support video.
      </video>

      {!watched && <p style={{ color: '#ccc' }}>Watch the entire video to unlock the quiz.</p>}
    </div>
  );
}
