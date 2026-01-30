import { useState } from 'react';
import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';
import './DancingCat.css';

const DANCE_MODES = [
  { name: 'dancing', label: 'Dance' },
  { name: 'bouncing', label: 'Bounce' },
  { name: 'wiggling', label: 'Wiggle' },
  { name: 'pulsing', label: 'Pulse' },
  { name: 'floating', label: 'Float' },
];

function DancingCat() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [danceMode, setDanceMode] = useState('dancing');
  const [speed, setSpeed] = useState(1);

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying);
  };

  const getAnimationClass = () => {
    return isPlaying ? danceMode : `${danceMode} paused`;
  };

  return (
    <div className="dancing-cat-container">
      <h1 className="title">Dancing Cat</h1>

      <div className="cat-wrapper">
        <img
          src={catSvg}
          alt="Dancing Cat"
          className={`cat-image ${getAnimationClass()}`}
          style={{ animationDuration: `${1 / speed}s` }}
        />
      </div>

      <div className="controls">
        <button
          className={`play-button ${isPlaying ? 'playing' : ''}`}
          onClick={toggleAnimation}
          aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>

        <div className="mode-selector">
          {DANCE_MODES.map((mode) => (
            <button
              key={mode.name}
              className={`mode-button ${danceMode === mode.name ? 'active' : ''}`}
              onClick={() => setDanceMode(mode.name)}
              aria-pressed={danceMode === mode.name}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className="speed-control">
          <label htmlFor="speed-slider">Speed: {speed.toFixed(1)}x</label>
          <input
            id="speed-slider"
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
          />
        </div>
      </div>

      <p className="instruction">
        Click the buttons to control the animation!
      </p>
    </div>
  );
}

export default DancingCat;
