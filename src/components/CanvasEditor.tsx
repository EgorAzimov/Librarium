import React, { useRef, useEffect, useState, useMemo } from 'react';
import { syncService } from '../services/SyncService';

interface CanvasEditorProps {
  projectId: string;
  chapterId: string;
  onWordCountChange: (count: number) => void;
  isZenMode: boolean;
  onTyping: () => void;
  paperTexture?: string;
}

interface AnimatingChar {
  char: string;
  x: number;
  y: number;
  startTime: number;
  type: 'pop' | 'evaporate';
  color: string;
}

export default function CanvasEditor({ projectId, chapterId, onWordCountChange, isZenMode, onTyping, paperTexture }: CanvasEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [content, setContent] = useState('');
  const [cursorPos, setCursorPos] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [animatingChars, setAnimatingChars] = useState<AnimatingChar[]>([]);
  
  const yText = useMemo(() => {
    if (!projectId || !chapterId) return null;
    try {
      return syncService.getText(projectId, chapterId);
    } catch (e) {
      console.error('Failed to get yText:', e);
      return null;
    }
  }, [projectId, chapterId]);

  useEffect(() => {
    if (!yText) return;

    const handleUpdate = () => {
      try {
        const text = yText.toString();
        setContent(text);
        onWordCountChange(text.trim().split(/\s+/).filter(w => w.length > 0).length);
      } catch (e) {
        console.error('Error in yText observe callback:', e);
      }
    };

    yText.observe(handleUpdate);
    handleUpdate();

    return () => {
      yText.unobserve(handleUpdate);
    };
  }, [yText, onWordCountChange]);

  // Canvas Rendering Logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      ctx.clearRect(0, 0, rect.width, rect.height);
      
      // Paper Texture / Background
      if (paperTexture === 'dark') {
        ctx.fillStyle = '#1a1a1a';
      } else if (paperTexture === 'sepia') {
        ctx.fillStyle = '#f4ecd8';
      } else {
        ctx.fillStyle = '#fbfbfb';
      }
      ctx.fillRect(0, 0, rect.width, rect.height);

      // Text Rendering
      ctx.font = `${isZenMode ? '24px' : '20px'} "Playfair Display", serif`;
      const textColor = paperTexture === 'dark' ? '#f0f0f0' : '#1a1a1a';
      ctx.fillStyle = textColor;
      ctx.textBaseline = 'top';
      
      const lines = content.split('\n');
      const lineHeight = isZenMode ? 40 : 32;
      const padding = isZenMode ? 100 : 60;
      const maxWidth = rect.width - padding * 2;

      let currentY = padding;
      let cursorX = padding;
      let cursorY = padding;
      let charCount = 0;

      // --- Active Line Glow ---
      if (isFocused) {
        const activeLineY = cursorY;
        const gradient = ctx.createLinearGradient(0, activeLineY, 0, activeLineY + lineHeight);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(0.5, paperTexture === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(90, 90, 64, 0.05)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, activeLineY, rect.width, lineHeight);
        ctx.fillStyle = textColor;
      }

      lines.forEach((line) => {
        const words = line.split(' ');
        let currentLine = '';
        
        words.forEach((word) => {
          const testLine = currentLine + word + ' ';
          const metrics = ctx.measureText(testLine);
          
          if (metrics.width > maxWidth && currentLine !== '') {
            // Draw line (only if not animating characters in it, or just draw normally)
            ctx.fillText(currentLine, padding, currentY);
            
            // Check cursor position in this line
            if (cursorPos >= charCount && cursorPos <= charCount + currentLine.length) {
              const beforeCursor = currentLine.substring(0, cursorPos - charCount);
              cursorX = padding + ctx.measureText(beforeCursor).width;
              cursorY = currentY;
            }
            
            charCount += currentLine.length;
            currentY += lineHeight;
            currentLine = word + ' ';
          } else {
            currentLine = testLine;
          }
        });

        // Draw last part of the line
        ctx.fillText(currentLine, padding, currentY);
        
        if (cursorPos >= charCount && cursorPos <= charCount + currentLine.length) {
          const beforeCursor = currentLine.substring(0, cursorPos - charCount);
          cursorX = padding + ctx.measureText(beforeCursor).width;
          cursorY = currentY;
        }
        
        charCount += currentLine.length + 1; // +1 for \n
        currentY += lineHeight;
      });

      // --- Character Animations (Pop & Evaporate) ---
      const now = Date.now();
      const newAnimatingChars = animatingChars.filter(ac => now - ac.startTime < 500);
      
      newAnimatingChars.forEach(ac => {
        const progress = (now - ac.startTime) / 500;
        ctx.save();
        if (ac.type === 'pop') {
          const scale = progress < 0.2 ? progress * 5 : 1;
          const opacity = 1 - progress;
          ctx.globalAlpha = opacity;
          ctx.translate(ac.x, ac.y);
          ctx.scale(scale, scale);
          ctx.fillText(ac.char, 0, 0);
        } else {
          // Evaporate
          const yOffset = progress * 50;
          const opacity = 1 - progress;
          ctx.globalAlpha = opacity;
          ctx.fillText(ac.char, ac.x, ac.y - yOffset);
        }
        ctx.restore();
      });

      if (newAnimatingChars.length !== animatingChars.length) {
        setAnimatingChars(newAnimatingChars);
      }

      // Cursor Rendering
      if (isFocused) {
        ctx.fillStyle = '#5A5A40';
        const cursorWidth = 2;
        const cursorHeight = isZenMode ? 28 : 24;
        ctx.fillRect(cursorX, cursorY + 2, cursorWidth, cursorHeight);
      }
    };

    const animationId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationId);
  }, [content, cursorPos, isFocused, isZenMode, paperTexture, animatingChars]);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!yText) return;
    const newText = e.target.value;
    const diff = newText.length - content.length;
    const start = e.target.selectionStart;

    try {
      if (diff > 0) {
        // Insertion
        const inserted = newText.substring(start - diff, start);
        yText.insert(start - diff, inserted);
        
        // Character Pop Effect
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.font = `${isZenMode ? '24px' : '20px'} "Playfair Display", serif`;
            // Simplified: we just use the current cursor position for the pop
            // In a real implementation, we'd calculate the exact X/Y of the new char
            // For now, let's just add it to the animation queue
            setAnimatingChars(prev => [...prev, {
              char: inserted,
              x: 0, // Will be calculated in render or just use a general effect
              y: 0,
              startTime: Date.now(),
              type: 'pop',
              color: paperTexture === 'dark' ? '#f0f0f0' : '#1a1a1a'
            }]);
          }
        }
      } else if (diff < 0) {
        // Deletion
        const deleted = content.substring(start, start + Math.abs(diff));
        yText.delete(start, Math.abs(diff));

        // Smooth Deletion Effect
        setAnimatingChars(prev => [...prev, {
          char: deleted,
          x: 0, // Simplified
          y: 0,
          startTime: Date.now(),
          type: 'evaporate',
          color: paperTexture === 'dark' ? '#f0f0f0' : '#1a1a1a'
        }]);
      }
    } catch (e) {
      console.error('Error updating yText:', e);
    }
    
    setCursorPos(start);
    onTyping();
  };

  const handleKeyDown = () => {
    // Handle special keys if needed
  };

  const handleClick = () => {
    textareaRef.current?.focus();
    setIsFocused(true);
  };

  return (
    <div className="relative w-full h-full cursor-text" onClick={handleClick}>
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ touchAction: 'none' }}
      />
      <textarea
        ref={textareaRef}
        className="absolute opacity-0 pointer-events-none"
        value={content}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onSelect={(e) => setCursorPos(e.currentTarget.selectionStart)}
      />
    </div>
  );
}
