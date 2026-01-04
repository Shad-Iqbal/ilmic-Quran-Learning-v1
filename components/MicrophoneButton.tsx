import React, { useEffect, useRef } from 'react';
import { Mic, Square } from 'lucide-react';

interface MicrophoneButtonProps {
  isRecording: boolean;
  isProcessing: boolean;
  onToggle: () => void;
  analyser?: AnalyserNode | null;
}

export const MicrophoneButton: React.FC<MicrophoneButtonProps> = ({ 
  isRecording, 
  isProcessing, 
  onToggle,
  analyser 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    if (isRecording && analyser && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const draw = () => {
        animationRef.current = requestAnimationFrame(draw);
        analyser.getByteFrequencyData(dataArray);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const barWidth = (canvas.width / bufferLength) * 2.5;
        let barHeight;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          barHeight = (dataArray[i] / 255) * canvas.height;
          
          // Gradient based on height
          const hue = (i / bufferLength) * 120 + 120; // Greenish to blueish
          ctx.fillStyle = `hsla(${hue}, 70%, 50%, 0.8)`;
          
          ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
          x += barWidth + 1;
        }
      };

      draw();
    } else {
      cancelAnimationFrame(animationRef.current);
    }

    return () => cancelAnimationFrame(animationRef.current);
  }, [isRecording, analyser]);

  return (
    <div className="relative flex flex-col items-center justify-center h-32 w-full">
      {/* Waveform Canvas */}
      <div className={`absolute top-0 left-0 w-full h-12 transition-opacity duration-300 pointer-events-none ${isRecording ? 'opacity-100' : 'opacity-0'}`}>
        <canvas 
          ref={canvasRef} 
          width={300} 
          height={48} 
          className="w-full h-full"
        />
      </div>

      {/* Ripple Animation when recording */}
      {isRecording && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="absolute w-20 h-20 bg-red-500 rounded-full opacity-10 animate-ping"></div>
          <div className="absolute w-16 h-16 bg-red-500 rounded-full opacity-20 animate-pulse"></div>
        </div>
      )}
      
      <button
        onClick={onToggle}
        disabled={isProcessing}
        className={`
          relative z-10 w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all transform hover:scale-105 active:scale-95
          ${isRecording ? 'bg-red-500 text-white' : 'bg-quran-600 text-white shadow-quran-200'}
          ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {isProcessing ? (
          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        ) : isRecording ? (
          <Square size={24} fill="currentColor" />
        ) : (
          <Mic size={28} />
        )}
      </button>
      
      <div className="mt-3 text-slate-500 text-xs font-bangla font-semibold tracking-wide">
        {isProcessing ? 'যাচাই করা হচ্ছে...' : isRecording ? 'থামতে চাপ দিন' : 'বলতে চাপ দিন'}
      </div>
    </div>
  );
};