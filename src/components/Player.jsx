import { useRef, useEffect, useState } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  List,
  Maximize2,
} from "lucide-react";

function Player({ currentTrack, isPlaying, setIsPlaying }) {
  const audioRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!currentTrack) return;
    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrack]);

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    const percent = (audio.currentTime / audio.duration) * 100;
    setProgress(percent || 0);
    setCurrentTime(audio.currentTime || 0);
    setDuration(audio.duration || 0);
  };

  const handleProgressClick = (e) => {
    const width = e.target.clientWidth;
    console.log(e)
    const offset = e.nativeEvent.offsetX;
    console.log(offset)
    const duration = audioRef.current.duration;
    console.log(duration)
    console.log(audioRef)
    audioRef.current.currentTime = (offset / width) * duration;
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  if (!currentTrack) return null;
  
  return (
    <div className="bg-black border-t border-gray-800 px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      {/* Left Section */}
      <div className="flex items-center space-x-3 w-full md:w-1/4">
        <img
          src={currentTrack.cover}
          alt={currentTrack.title}
          className="w-14 h-14 rounded-md"
        />
        <div className="truncate">
          <p className="text-sm font-semibold text-white truncate">{currentTrack.title}</p>
          <p className="text-xs text-gray-400 truncate">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Middle Section */}
      <div className="flex flex-col items-center w-full md:w-2/4">
        <div className="flex items-center justify-center space-x-5">
          <Shuffle className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
          <SkipBack className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
          {isPlaying ? (
            <Pause
              className="w-8 h-8 text-white cursor-pointer"
              onClick={() => setIsPlaying(false)}
            />
          ) : (
            <Play
              className="w-8 h-8 text-white cursor-pointer"
              onClick={() => setIsPlaying(true)}
            />
          )}
          <SkipForward className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
          <Repeat className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
        </div>

        {/* Progress Bar */}
        <div
          className="w-full h-1 bg-gray-700 rounded-full mt-2 cursor-pointer"
          onClick={handleProgressClick}
        >
          <div
            className="h-1 bg-green-500 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Timer */}
        <div className="flex justify-between w-full text-xs text-gray-400 mt-1 px-1">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4 w-full md:w-1/4 justify-end">
        <List className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
        <Volume2 className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
        <Maximize2 className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
      </div>

      {/* Audio */}
      <audio
        ref={audioRef}
        src={currentTrack.src}
        onTimeUpdate={handleTimeUpdate}
      />
    </div>
  );
}

export default Player;