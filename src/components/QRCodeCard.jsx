import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Calendar, Download, Check, Link as LinkIcon } from 'lucide-react';

export const QRCodeCard = ({
  targetUrl,
  dateStr = '22 December 2022',
  onToast,
}) => {
  const canvasRef = useRef(null);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        targetUrl || 'https://dribbble.com/Mailtumator',
        {
          width: 140,
          margin: 1,
          color: {
            dark: '#0f172a',
            light: '#ffffff',
          },
          errorCorrectionLevel: 'H',
        },
        (err) => {
          if (err) console.error('QR code generation error:', err);
        }
      );
    }
  }, [targetUrl]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    
    // Create high-res offscreen canvas
    const downloadCanvas = document.createElement('canvas');
    downloadCanvas.width = 600;
    downloadCanvas.height = 600;
    
    QRCode.toCanvas(
      downloadCanvas,
      targetUrl || 'https://dribbble.com/Mailtumator',
      {
        width: 600,
        margin: 2,
        color: {
          dark: '#0f172a',
          light: '#ffffff',
        },
        errorCorrectionLevel: 'H',
      },
      () => {
        const link = document.createElement('a');
        link.download = `qrcode-${Date.now()}.png`;
        link.href = downloadCanvas.toDataURL('image/png');
        link.click();
        
        setDownloaded(true);
        onToast('QR Code downloaded successfully!');
        setTimeout(() => setDownloaded(false), 2000);
      }
    );
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-bold text-gray-900 tracking-wide uppercase">
          QR CODE
        </h3>
        <button
          type="button"
          onClick={handleDownload}
          className="bg-[#1E6BFF] hover:bg-blue-600 active:scale-95 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-[0_2px_8px_rgba(30,107,255,0.25)] cursor-pointer"
        >
          {downloaded ? <Check size={14} /> : <Download size={14} />}
          <span>{downloaded ? 'Saved!' : 'Download PNG'}</span>
        </button>
      </div>

      {/* Content Row: QR code + Info */}
      <div className="flex items-center gap-5">
        {/* QR Code Canvas */}
        <div className="relative p-2 bg-white rounded-xl border border-gray-100 shadow-sm flex items-center justify-center shrink-0">
          <canvas ref={canvasRef} className="w-[100px] h-[100px] rounded-lg block" />
          {/* Decorative center blue accent dot matching design */}
          <div className="absolute inset-0 m-auto w-3.5 h-3.5 bg-[#1E6BFF] rounded-full ring-2 ring-white pointer-events-none shadow-sm flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
          </div>
        </div>

        {/* Info Column */}
        <div className="space-y-3 min-w-0 flex-1">
          <div className="flex items-center gap-2.5 text-gray-700 text-xs truncate">
            <LinkIcon size={14} className="text-gray-400 shrink-0" />
            <span className="truncate hover:text-[#1E6BFF] cursor-pointer" title={targetUrl}>
              {targetUrl}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-gray-700 text-xs">
            <Calendar size={14} className="text-gray-400 shrink-0" />
            <span>{dateStr}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
