import React, { useRef } from 'react';

function VideoPlay({ play, setPlay }) {

  const showVideo = useRef(null);

  const handleClose = (e) => {
    if (e.target === showVideo.current) {
      setPlay(false);
    }
  };

  if (!play) return null; 

  return (
    <div
      ref={showVideo}
      onClick={handleClose}
      className="fixed inset-0 z-50 flex justify-center items-center bg-black/80 backdrop-blur-md"
    >
      <video
        src="/image/uu.webm"
        autoPlay
        loop
        muted
        controls
        className="max-w-[90%] max-h-[90%] rounded-lg border-4 border-white"
      />
    </div>
  );
}

export default VideoPlay;
