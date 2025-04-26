import { useRef, useState } from "react";

export function Video() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-12 bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="px-6 py-5">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          🎥 COurse Title
        </h2>

        {/* Video Container */}
        <div className="relative w-full overflow-hidden rounded-xl aspect-video bg-black">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            src="https://www.w3schools.com/html/mov_bbb.mp4"
            controls={false}
            poster="https://img.youtube.com/vi/Ke90Tje7VS0/maxresdefault.jpg"
          />

          {/* Overlay Controls */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={togglePlay}
              className="bg-black bg-opacity-50 p-4 rounded-full hover:bg-opacity-70 transition duration-200"
            >
              {isPlaying ? (
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 9v6m4-6v6"
                  />
                </svg>
              ) : (
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M6 4l12 6-12 6V4z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
