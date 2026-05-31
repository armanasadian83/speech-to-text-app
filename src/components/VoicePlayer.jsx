import React, { useState, useRef, useEffect } from 'react';


import { IoIosPlay } from "react-icons/io";
import { IoStopSharp } from "react-icons/io5";
import { MdOutlinePause } from "react-icons/md";
import { FaVolumeHigh } from "react-icons/fa6";
import { IoMdVolumeMute } from "react-icons/io";

// A simple custom audio player designed and programmed alongside the help of AI


const VoicePlayer = ({ audioSrc }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (error) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const resetAudio = () => {
      if (error) return;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setCurrentTime(0);
        setIsPlaying(false);
      }
  }


  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
    setIsLoading(false);
  };

  const handleProgressChange = (e) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    audioRef.current.currentTime = time;
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);

    if(isMuted === false){
        audioRef.current.volume = 0;
        setVolume(0);
    }

    else{
        audioRef.current.volume = 0.5;
        setVolume(0.5);
    }
    
  };

  const handleError = (e) => {
    console.error("Audio error:", e);
    setError("Failed to load audio. The link might be invalid or blocked.");
    setIsLoading(false);
  };

  const handleCanPlay = () => {
    setIsLoading(false);
    setError(null);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, []);

  return (
    <div className="inline-flex">
      <audio
        ref={audioRef}
        src={audioSrc}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />
      
      <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full shadow-sm" >

        <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="w-16 max-[800px]:w-8 h-[2px] rounded-lg cursor-pointer accent-blue-500"
            dir='ltr'
        />

        <button 
          className="text-black rounded-full flex items-center justify-center text-sm transition pl-2"
          onClick={toggleMute}
        >
            {isMuted ? <IoMdVolumeMute /> : <FaVolumeHigh />}
        </button>

        <span className="text-xs text-gray-600">
            {formatTime(duration)}
        </span>

        <input
            type="range"
            value={currentTime}
            max={duration || 0}
            onChange={handleProgressChange}
            className="w-64 max-[800px]:w-20 h-[2px] rounded-lg cursor-pointer bg-gray-300 accent-blue-500"
            dir='ltr'
        />

        <button 
            onClick={togglePlay} 
            disabled={!!error || isLoading}
            className="disabled:bg-gray-400 text-black rounded-full flex items-center justify-center 
            shadow-sm transition-transform hover:scale-105 text-lg"
            title="Stop and reset"
        >
            {isPlaying ? <MdOutlinePause /> : <IoIosPlay />}
        </button>

        <button 
          onClick={resetAudio} 
          className="text-black rounded-full flex items-center justify-center text-lg transition"
        >
            <IoStopSharp />
        </button>

        
      </div>
    </div>
  );
};

export default VoicePlayer;