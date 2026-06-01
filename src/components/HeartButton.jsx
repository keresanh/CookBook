/**
 * Interactive heart/favourite button with audio feedback and animation.
 *
 * Features:
 * - Toggleable heart button for marking recipes as favourite
 * - Web Audio API for generating procedural sound effects
 * - CSS pulse animation on toggle
 * - Different sounds for favourite (positive chord) and unfavourite (swoosh)
 */

import { useState } from 'react';

/**
 * Heart button component with audio feedback for favourite toggling.
 */
export default function HeartButton({ isFavourite, toggleFavourite }) {
  const [pulse, setPulse] = useState(false);

  /**
   * Plays an audio signal using Web Audio API.
   * Generates different tones based on favourite/unfavourite action.
   */
  const playSound = (favourite) => {
    try {
      // Web Audio API context
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;

      if (favourite) {
        playPositiveSound({ ctx, now });
      } else {
        playNegativeSound({ ctx, now });
      }
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  }

  /**
   * Generates a positive sound effect for favourite action.
   * Plays three notes simultaneously at frequencies: C5, E5, G5.
   */
  const playPositiveSound = ({ ctx, now }) => { 
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 frequencies
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.08);

      gain.gain.setValueAtTime(0.15, now + index * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + index * 0.08);
      osc.stop(now + index * 0.08 + 0.3);
    });
  }

  /**
   * Generates a negative sound effect for unfavourite action.
   */
  const playNegativeSound = ({ ctx, now }) => { 
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(392.00, now); // G4
    osc.frequency.exponentialRampToValueAtTime(261.63, now + 0.2); // C4

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.25);
  }

  /**
   * Handles heart button click:
   * - Triggers pulse animation
   * - Plays audio feedback
   */
  const handleToggle = () => {
    const nextIsFavourite = !isFavourite;

    // Animation
    setPulse(true);
    setTimeout(() => setPulse(false), 400);

    // Audio
    playSound(nextIsFavourite);

    if (toggleFavourite) {
      toggleFavourite();
    }
  };

  return (
    <button
      className={`fav-heart-btn ${pulse ? 'favourited' : ''}`}
      onClick={handleToggle}
      title={isFavourite ? "Remove from Favourites" : "Add to Favourites"}
      type="button"
    >
      {
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className={isFavourite ? "filled" : ""}
        >
          <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
      }
    </button>
  );
}