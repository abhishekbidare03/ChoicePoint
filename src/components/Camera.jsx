import { useState, useRef, useCallback } from 'react';
import { canvasToBlob } from '../utils/helpers';

export default function Camera({ onCapture, onFallback }) {
  const [mode, setMode] = useState('idle');
  const [preview, setPreview] = useState(null);
  const [textMenu, setTextMenu] = useState('');
  const [error, setError] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const canvasRef = useRef(null);

  const startCamera = useCallback(async () => {
    setError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 } } });
      streamRef.current = stream; if (videoRef.current) videoRef.current.srcObject = stream;
      setMode('camera');
    } catch { setError('Camera interface unavailable. Please utilize the text input fallback.'); }
  }, []);

  const stopCamera = useCallback(() => { streamRef.current?.getTracks().forEach((t) => t.stop()); streamRef.current = null; }, []);
  const capturePhoto = useCallback(async () => {
    const video = videoRef.current; const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    setPreview(canvas.toDataURL('image/jpeg', 0.8)); stopCamera(); setMode('preview');
    onCapture(await canvasToBlob(canvas));
  }, [onCapture, stopCamera]);

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-4 md:p-6 shadow-sm">
      <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-4">Acquire Data</h2>
      
      {mode === 'idle' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button onClick={startCamera} className="flex flex-col items-center justify-center p-8 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 hover:border-slate-300 transition-all font-semibold text-slate-700">
            <span className="text-3xl mb-2 block">📷</span> Image Capture
            <span className="text-xs font-normal text-slate-500 mt-2 block">Utilize device optics</span>
          </button>
          <button onClick={() => setMode('text')} className="flex flex-col items-center justify-center p-8 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 hover:border-slate-300 transition-all font-semibold text-slate-700">
            <span className="text-3xl mb-2 block">⌨️</span> Text Input
            <span className="text-xs font-normal text-slate-500 mt-2 block">Manual specification</span>
          </button>
        </div>
      )}

      {mode === 'camera' && (
        <div className="relative">
          <div className="overflow-hidden rounded-xl border border-slate-300 shadow-inner bg-slate-900" style={{ height: '300px' }}>
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-4 left-0 w-full flex justify-center gap-6">
            <button onClick={() => { stopCamera(); setMode('idle'); }} className="px-6 py-3 rounded-full bg-slate-800 text-white shadow-md font-semibold hover:bg-slate-700 transition">Abort</button>
            <button onClick={capturePhoto} className="px-8 py-3 rounded-full bg-emerald-600 text-white font-bold shadow-md hover:bg-emerald-500 transition">Capture</button>
          </div>
          <canvas ref={canvasRef} className="hidden" />
        </div>
      )}

      {mode === 'preview' && preview && (
        <div className="relative">
          <img src={preview} alt="Captured" className="w-full rounded-xl object-cover border border-slate-200" style={{ height: '300px' }} />
          <button onClick={() => { setPreview(null); setMode('idle'); onCapture(null); }} className="absolute top-4 right-4 bg-white/90 backdrop-blur text-slate-800 px-4 py-2 font-semibold shadow-md rounded-lg">Reset Input</button>
        </div>
      )}

      {mode === 'text' && (
        <div className="space-y-4">
          <textarea value={textMenu} onChange={(e) => setTextMenu(e.target.value)} placeholder="Specify available nutritional sources delimited by line or comma..." className="w-full bg-white border border-slate-300 rounded-xl p-4 text-slate-800 min-h-[140px] focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition" />
          <div className="flex gap-3">
            <button onClick={() => { setMode('idle'); setTextMenu(''); }} className="flex-1 py-3 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200">Cancel</button>
            <button onClick={() => { if(textMenu.trim()) { onFallback(textMenu.trim()); setMode('idle'); } }} disabled={!textMenu.trim()} className="flex-1 py-3 bg-emerald-600 text-white font-semibold rounded-xl disabled:opacity-50 hover:bg-emerald-700">Submit Data</button>
          </div>
        </div>
      )}

      {error && <p className="text-rose-600 text-sm mt-4 font-medium">{error}</p>}
    </section>
  );
}
