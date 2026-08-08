import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, ShieldAlert, Monitor, Terminal, Gamepad2 } from 'lucide-react';

export default function CrtMonitor() {
  const [activeTab, setActiveTab] = useState('scan'); // 'scan', 'logs', 'game'
  const [logs, setLogs] = useState([]);
  const [gameState, setGameState] = useState('idle'); // 'idle', 'playing', 'gameover'
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const logContainerRef = useRef(null);
  const gameCanvasRef = useRef(null);
  const scanCanvasRef = useRef(null);
  const snakeRef = useRef([[10, 10]]);
  const directionRef = useRef([1, 0]);
  const foodRef = useRef([5, 5]);
  const gameIntervalRef = useRef(null);

  // Play retro synthesized sound
  const playRetroSound = (type) => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (type === 'eat') {
        // High pitched retro bloop
        osc.type = 'square';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } else if (type === 'hit') {
        // Low pitched noise explosion
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(20, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } else if (type === 'click') {
        // Soft click
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1000, ctx.currentTime);
        gain.gain.setValueAtTime(0.03, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
        osc.start();
        osc.stop(ctx.currentTime + 0.03);
      }
    } catch (e) {
      // AudioContext could be blocked by browser policy until user gesture
    }
  };

  // Switch tabs
  const handleTabChange = (tab) => {
    playRetroSound('click');
    setActiveTab(tab);
  };

  // Face Scan Canvas Animation
  useEffect(() => {
    if (activeTab !== 'scan') return;
    const canvas = scanCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let scanY = 0;
    let direction = 1;
    let angle = 0;

    // Generate static nodes representing a face profile mesh
    const facePoints = [];
    // Generate a 3D-like skull/face grid of points
    for (let lat = -5; lat <= 5; lat++) {
      const radius = 55 * Math.cos((lat * Math.PI) / 14); // basic sphere-like profile
      for (let lon = -5; lon <= 5; lon++) {
        const xAngle = (lon * Math.PI) / 8;
        // Distort sphere to look slightly like a face mesh (nose, chin extrusion)
        let zDistort = Math.cos(lat/3) * Math.cos(lon/3) * 15;
        if (lat === 0 && lon === 0) zDistort += 10; // Nose bump
        
        facePoints.push({
          x: radius * Math.sin(xAngle),
          y: lat * 14,
          z: radius * Math.cos(xAngle) + zDistort
        });
      }
    }

    const resize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      ctx.fillStyle = 'rgba(6, 8, 9, 0.25)'; // trail effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2 - 10;
      angle += 0.015;

      // Draw horizontal raster scan overlay lines
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.03)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.height; i += 6) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // Draw the rotating 3D face points
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.15)';
      ctx.lineWidth = 0.5;

      // Project and rotate points
      const projected = facePoints.map(p => {
        // Rotate around Y axis
        const cosY = Math.cos(angle);
        const sinY = Math.sin(angle);
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;

        // Perspective projection
        const scale = 200 / (200 + z1);
        return {
          x: cx + x1 * scale,
          y: cy + p.y * scale,
          z: z1,
          scale: scale
        };
      });

      // Draw wireframe connection lines
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        // Connect to neighbors
        if (i % 11 !== 10) { // right neighbor
          const p2 = projected[i + 1];
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
        if (i < projected.length - 11) { // bottom neighbor
          const p2 = projected[i + 11];
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      // Draw dots
      projected.forEach(p => {
        const size = Math.max(0.5, p.scale * 1.8);
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw face recognition bounding box / brackets
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
      ctx.lineWidth = 1;
      const bSize = 65;
      
      // Top Left corner
      ctx.beginPath(); ctx.moveTo(cx - bSize, cy - bSize + 15); ctx.lineTo(cx - bSize, cy - bSize); ctx.lineTo(cx - bSize + 15, cy - bSize); ctx.stroke();
      // Top Right corner
      ctx.beginPath(); ctx.moveTo(cx + bSize, cy - bSize + 15); ctx.lineTo(cx + bSize, cy - bSize); ctx.lineTo(cx + bSize - 15, cy - bSize); ctx.stroke();
      // Bottom Left corner
      ctx.beginPath(); ctx.moveTo(cx - bSize, cy + bSize - 15); ctx.lineTo(cx - bSize, cy + bSize); ctx.lineTo(cx - bSize + 15, cy + bSize); ctx.stroke();
      // Bottom Right corner
      ctx.beginPath(); ctx.moveTo(cx + bSize, cy + bSize - 15); ctx.lineTo(cx + bSize, cy + bSize); ctx.lineTo(cx + bSize - 15, cy + bSize); ctx.stroke();

      // Scan Laser line
      scanY += direction * 1.5;
      if (scanY > bSize + 20 || scanY < -bSize - 20) {
        direction *= -1;
      }
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - bSize - 10, cy + scanY);
      ctx.lineTo(cx + bSize + 10, cy + scanY);
      ctx.stroke();

      // Add visual glow to laser line
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.15)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx - bSize - 10, cy + scanY);
      ctx.lineTo(cx + bSize + 10, cy + scanY);
      ctx.stroke();

      // Draw overlay text info
      ctx.fillStyle = '#ef4444';
      ctx.font = '7px "Space Mono"';
      ctx.fillText(`LASER SCAN: ${((scanY + bSize) / (bSize * 2) * 100).toFixed(0)}%`, cx - bSize, cy + bSize + 16);
      ctx.fillText('SUBJECT: VERIFIED', cx - bSize, cy - bSize - 10);

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [activeTab]);

  // System Logs Loop
  useEffect(() => {
    if (activeTab !== 'logs') return;
    
    const initialLogs = [
      'BOOTING PORTFOLIO CORE ENGINE...',
      'SYSTEM VERSION: 2.6.21-LTS',
      'CPU: AMD RYZEN TERMINAL CORE',
      'GPU: NVIDIA DOTMATRIX ACCELERATOR',
      'MEMORY DETECTED: 16384 MB ... OK',
      'LOADING GRAPHICS SUBSYSTEM ... OK',
      'LOADING DOTO FONTS & STYLE SHEETS ... OK',
      'CONNECTING TO NETWORKS ... SECURE',
      'SCANNING PROJECT REPOSITORIES ... 3 MOUNTED',
      'PORTFOLIO ENGINE LOADED SUCCESSFULLY.',
      '----------------------------------------',
      'WELCOME, VISITOR. SYSTEM STANDBY.',
    ];
    setLogs(initialLogs);

    const logsDatabase = [
      'System check: HEALTH OK (Temp: 42C)',
      'Memory utilization: 4.8 GB / 16.0 GB',
      'Network routing: IPv6 node handshake active',
      'Fetching Github repo: WeatherApp - 200 OK',
      'Synthesizing CRT visual filters... complete',
      'Garbage collector: cleared 24KB references',
      'User connection request from local terminal',
      'Warning: Retro-synth audio buffer warming up',
      'Loading portfolio skills matrix... success',
      'Compiling ReactJS build chunks... 0.04s',
      'Refreshing 3D dot-mesh canvas coordinates',
      'Query response: Projects data parsed',
    ];

    const interval = setInterval(() => {
      const randomLog = logsDatabase[Math.floor(Math.random() * logsDatabase.length)];
      const timestamp = new Date().toLocaleTimeString();
      setLogs(prev => {
        const next = [...prev, `[${timestamp}] ${randomLog}`];
        if (next.length > 50) next.shift(); // keep log buffer size capped
        return next;
      });
    }, 2200);

    return () => clearInterval(interval);
  }, [activeTab]);

  // Auto-scroll logs to bottom
  useEffect(() => {
    if (activeTab === 'logs' && logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs, activeTab]);

  // Snake Game Logic
  useEffect(() => {
    if (activeTab !== 'game') {
      if (gameIntervalRef.current) clearInterval(gameIntervalRef.current);
      return;
    }

    const canvas = gameCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const gridSize = 10;
    const tileCount = 20;

    const drawGame = () => {
      // Clear screen
      ctx.fillStyle = '#060809';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (gameState === 'idle') {
        ctx.fillStyle = '#ef4444';
        ctx.font = '10px "Space Mono"';
        ctx.textAlign = 'center';
        ctx.fillText('RETRO SNAKE GAME', canvas.width / 2, canvas.height / 2 - 25);
        
        ctx.fillStyle = '#a1a1aa';
        ctx.font = '7px "Space Mono"';
        ctx.fillText('CLICK BUTTON BELOW OR PRESS', canvas.width / 2, canvas.height / 2 + 5);
        ctx.fillText('ENTER KEY TO START GAME', canvas.width / 2, canvas.height / 2 + 18);
        ctx.fillText('USE ARROW KEYS OR WASD TO MOVE', canvas.width / 2, canvas.height / 2 + 35);
        return;
      }

      if (gameState === 'gameover') {
        ctx.fillStyle = '#ef4444';
        ctx.font = '12px "Space Mono"';
        ctx.textAlign = 'center';
        ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 20);
        
        ctx.fillStyle = '#fafafa';
        ctx.font = '9px "Space Mono"';
        ctx.fillText(`SCORE: ${score}`, canvas.width / 2, canvas.height / 2);
        
        ctx.fillStyle = '#a1a1aa';
        ctx.font = '7px "Space Mono"';
        ctx.fillText('CLICK RESTART OR PRESS ENTER TO PLAY', canvas.width / 2, canvas.height / 2 + 25);
        return;
      }

      // Move snake
      const head = [
        snakeRef.current[0][0] + directionRef.current[0],
        snakeRef.current[0][1] + directionRef.current[1]
      ];

      // Check wall collision
      if (head[0] < 0 || head[0] >= tileCount || head[1] < 0 || head[1] >= tileCount) {
        handleGameOver();
        return;
      }

      // Check self collision
      for (let i = 0; i < snakeRef.current.length; i++) {
        if (snakeRef.current[i][0] === head[0] && snakeRef.current[i][1] === head[1]) {
          handleGameOver();
          return;
        }
      }

      // Insert new head
      snakeRef.current.unshift(head);

      // Check food collision
      if (head[0] === foodRef.current[0] && head[1] === foodRef.current[1]) {
        playRetroSound('eat');
        setScore(prev => {
          const next = prev + 10;
          if (next > highScore) setHighScore(next);
          return next;
        });
        generateFood();
      } else {
        // Remove tail
        snakeRef.current.pop();
      }

      // Draw grid scanlines (very subtle)
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.02)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < canvas.width; i += gridSize) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
      }

      // Draw food (pulsing red dot)
      const foodPulse = Math.abs(Math.sin(Date.now() / 150)) * 2 + 2;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(
        foodRef.current[0] * gridSize + gridSize / 2,
        foodRef.current[1] * gridSize + gridSize / 2,
        foodPulse,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Draw snake (matrix dots)
      snakeRef.current.forEach((cell, index) => {
        ctx.fillStyle = index === 0 ? '#ef4444' : 'rgba(239, 68, 68, 0.8)';
        ctx.fillRect(
          cell[0] * gridSize + 1,
          cell[1] * gridSize + 1,
          gridSize - 2,
          gridSize - 2
        );
        // Draw center dot
        ctx.fillStyle = index === 0 ? '#fafafa' : '#ef4444';
        ctx.fillRect(
          cell[0] * gridSize + 4,
          cell[1] * gridSize + 4,
          2,
          2
        );
      });
    };

    const handleGameOver = () => {
      playRetroSound('hit');
      setGameState('gameover');
      if (gameIntervalRef.current) clearInterval(gameIntervalRef.current);
    };

    const generateFood = () => {
      let rx, ry;
      let onSnake = true;
      while (onSnake) {
        rx = Math.floor(Math.random() * tileCount);
        ry = Math.floor(Math.random() * tileCount);
        onSnake = snakeRef.current.some(cell => cell[0] === rx && cell[1] === ry);
      }
      foodRef.current = [rx, ry];
    };

    // Main game loop run
    gameIntervalRef.current = setInterval(drawGame, 100);

    return () => {
      if (gameIntervalRef.current) clearInterval(gameIntervalRef.current);
    };
  }, [activeTab, gameState, score, highScore]);

  // Handle keyboard listener for Snake
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeTab !== 'game') return;

      const key = e.key.toLowerCase();
      
      // Prevent browser scroll for arrows and space
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'enter'].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }

      if (gameState === 'playing') {
        if ((key === 'arrowup' || key === 'w') && directionRef.current[1] !== 1) {
          directionRef.current = [0, -1];
        } else if ((key === 'arrowdown' || key === 's') && directionRef.current[1] !== -1) {
          directionRef.current = [0, 1];
        } else if ((key === 'arrowleft' || key === 'a') && directionRef.current[0] !== 1) {
          directionRef.current = [-1, 0];
        } else if ((key === 'arrowright' || key === 'd') && directionRef.current[0] !== -1) {
          directionRef.current = [1, 0];
        }
      }

      if (e.key === 'Enter') {
        if (gameState === 'idle' || gameState === 'gameover') {
          startGame();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, gameState]);

  const startGame = () => {
    playRetroSound('click');
    snakeRef.current = [[10, 10], [10, 11], [10, 12]];
    directionRef.current = [0, -1];
    foodRef.current = [5, 5];
    setScore(0);
    setGameState('playing');
  };

  return (
    <div className="crt-monitor">
      {/* Top bevel screws and visual styling */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '9px', color: 'var(--text-muted)' }}>
        <span>MODEL: AI.MODELS.CRT20</span>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span>STATUS: ONLINE</span>
          <span className="crt-led blink"></span>
        </div>
      </div>

      {/* Actual Screen Bezel */}
      <div className="crt-bezel">
        <div className="crt-screen-container">
          <div className="crt-scanline"></div>
          
          {/* TAB 1: FACE SCAN */}
          {activeTab === 'scan' && (
            <div className="crt-screen red-theme" style={{ display: 'flex', padding: 0 }}>
              <div style={{ width: '60%', height: '100%', position: 'relative' }}>
                <canvas ref={scanCanvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
              </div>
              <div style={{ width: '40%', height: '100%', borderLeft: '1px solid rgba(239, 68, 68, 0.15)', padding: '12px', fontSize: '8px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontFamily: 'var(--font-mono)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ borderBottom: '1px solid rgba(239, 68, 68, 0.3)', paddingBottom: '3px', fontWeight: 'bold' }}>
                    DEEPFAKE.DETECTION.SYSTEM
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>MODEL TYPE</div>
                    <div style={{ fontWeight: 'bold' }}>CONVNEXT / SWIN</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>RECOGNITION</div>
                    <div style={{ fontWeight: 'bold' }}>LIVE PREVIEW</div>
                  </div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)' }}>CONFIDENCE</div>
                  <div style={{ color: '#fafafa', fontSize: '11px', fontWeight: 'bold', margin: '2px 0' }}>98.67%</div>
                  <div style={{ width: '100%', background: 'rgba(239, 68, 68, 0.1)', height: '4px', position: 'relative' }}>
                    <div style={{ width: '98.67%', background: '#ef4444', height: '100%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SYSTEM LOGS */}
          {activeTab === 'logs' && (
            <div 
              ref={logContainerRef} 
              className="crt-screen red-theme scrollbar-thin" 
              style={{ padding: '12px', whiteSpace: 'pre-wrap', scrollBehavior: 'smooth' }}
            >
              {logs.map((log, index) => (
                <div key={index} style={{ marginBottom: '3px' }}>
                  {log}
                </div>
              ))}
              <span className="terminal-cursor"></span>
            </div>
          )}

          {/* TAB 3: RETRO SNAKE GAME */}
          {activeTab === 'game' && (
            <div className="crt-screen red-theme" style={{ display: 'flex', padding: 0, overflow: 'hidden' }}>
              <div style={{ width: '200px', height: '100%', padding: '10px' }}>
                <canvas 
                  ref={gameCanvasRef} 
                  width={200} 
                  height={200} 
                  style={{ display: 'block', border: '1px solid rgba(239, 68, 68, 0.2)', width: '100%', height: '100%' }} 
                />
              </div>
              <div style={{ flex: 1, padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: '1px solid rgba(239, 68, 68, 0.15)', fontSize: '8px', fontFamily: 'var(--font-mono)' }}>
                <div>
                  <div style={{ fontWeight: 'bold', borderBottom: '1px solid rgba(239, 68, 68, 0.3)', paddingBottom: '3px', marginBottom: '8px' }}>
                    SNAKE.CORE
                  </div>
                  <div style={{ marginBottom: '6px' }}>
                    <div style={{ color: 'var(--text-muted)' }}>SCORE</div>
                    <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#fafafa' }}>{score}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>HIGH SCORE</div>
                    <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#ef4444' }}>{highScore}</div>
                  </div>
                </div>
                {gameState !== 'playing' && (
                  <button 
                    onClick={startGame}
                    className="btn-nothing btn-nothing-red"
                    style={{ fontSize: '7px', padding: '6px 8px', justifyContent: 'center', width: '100%' }}
                  >
                    {gameState === 'gameover' ? 'RESTART' : 'PLAY [ENTER]'}
                  </button>
                )}
                {gameState === 'playing' && (
                  <div style={{ color: 'var(--text-muted)', fontSize: '7px', fontStyle: 'italic', animation: 'led-blink 1s infinite alternate' }}>
                    RUNNING...
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Monitor Casing Knobs and Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px', padding: '0 4px' }}>
        {/* Buttons to switch modes */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={() => handleTabChange('scan')} 
            className={`btn-nothing ${activeTab === 'scan' ? 'active' : ''}`}
            style={{ padding: '6px 12px', fontSize: '9px', display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            <Monitor size={10} />
            SCAN
          </button>
          <button 
            onClick={() => handleTabChange('logs')} 
            className={`btn-nothing ${activeTab === 'logs' ? 'active' : ''}`}
            style={{ padding: '6px 12px', fontSize: '9px', display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            <Terminal size={10} />
            LOGS
          </button>
          <button 
            onClick={() => handleTabChange('game')} 
            className={`btn-nothing ${activeTab === 'game' ? 'active' : ''}`}
            style={{ padding: '6px 12px', fontSize: '9px', display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            <Gamepad2 size={10} />
            GAME
          </button>
        </div>

        {/* Vintage dial knob visual style */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '3px' }}>
            <span style={{ width: '4px', height: '10px', background: '#3f3f46', borderRadius: '1px' }}></span>
            <span style={{ width: '4px', height: '10px', background: '#27272a', borderRadius: '1px' }}></span>
            <span style={{ width: '4px', height: '10px', background: '#27272a', borderRadius: '1px' }}></span>
          </div>
          <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#2a2c33', border: '1px solid #3f3f46', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '2px', height: '8px', background: '#ef4444', transform: activeTab === 'scan' ? 'rotate(-45deg)' : activeTab === 'logs' ? 'rotate(0deg)' : 'rotate(45deg)', transition: 'transform 0.3s ease' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
