/**
 * Renders an interactive difficulty meter visualization using HTML5 Canvas.
 * Displays recipe difficulty level as a gauge with needle indicator.
 *
 * Features:
 * - Canvas-based meter visualization (gauge-style interface)
 * - Draws background arc, difficulty arc, and needle pointer
 * - Dynamic colors based on difficulty level (green=Easy, orange=Medium, red=Hard)
 * - Generates markup and pointer indicator using Canvas 2D API
 * - Responsive to difficulty prop changes with re-draw
 */

import { useRef, useEffect } from 'react';

/**
 * Difficulty meter component using Canvas API for visual rendering.
 */
export default function DifficultyBar({ difficulty }) {
  const canvasRef = useRef(null);

  // Redraw canvas when difficulty level changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear previous drawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Calculate canvas center and radius for gauge
    const cx = canvas.width / 2;
    const cy = canvas.height - 15;
    const radius = 80;

    // Determine needle angle and color based on difficulty
    let targetAngle = Math.PI; 
    let meterColor = '#3b7a57';
    const level = difficulty?.toLowerCase() || 'easy';

    if (level === 'medium') {
      targetAngle = Math.PI * 1.5; 
      meterColor = '#d98a29';
    } else if (level === 'hard') {
      targetAngle = Math.PI * 2.0; 
      meterColor = '#c05c3e'; 
    }

    // Draw background arc 
    ctx.beginPath();
    ctx.arc(cx, cy, radius, Math.PI, Math.PI * 2, false);
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#e3d5c5';
    ctx.stroke();

    // Draw active/filled difficulty arc
    ctx.beginPath();
    ctx.arc(cx, cy, radius, Math.PI, targetAngle, false);
    ctx.lineWidth = 14;
    ctx.strokeStyle = meterColor;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Draw needle pointer at target angle
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(targetAngle);
    
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(radius - 12, 0);
    ctx.lineTo(0, 6);
    ctx.closePath();
    ctx.fillStyle = '#4e3629'; 
    ctx.fill();
    ctx.restore();

    // Center hub circle
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#4e3629';
    ctx.fill();

    // Centered difficulty label above the meter
    ctx.font = 'bold 12px sans-serif';
    ctx.fillStyle = '#4e3629';
    ctx.textAlign = 'center';
    ctx.fillText(difficulty.toUpperCase(), cx, cy - 25);
  }, [difficulty]);

  return (
    <div className="difficulty-meter-container">
      <span className="meter-label">Difficulty Level</span>
      <canvas 
        ref={canvasRef} 
        width="220" 
        height="120" 
        aria-label={`Difficulty meter showing ${difficulty}`}
      />
    </div>
  );
}