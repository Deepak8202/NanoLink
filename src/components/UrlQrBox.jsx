import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import {
  Link2,
  Sparkles,
  Copy,
  Check,
  Download,
  ExternalLink,
  Share2,
  ArrowRight,
  Clock,
  Trash2,
  Sliders,
} from 'lucide-react';

export const UrlQrBox = ({ onToast }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [showCustomSlug, setShowCustomSlug] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Active / currently generated link
  const [currentLink, setCurrentLink] = useState({
    id: '1',
    originalUrl: 'https://dribbble.com/shots/19953119-Invozo-Invoice-Landing-Page',
    shortUrl: 'https://short.link/InvoiceLandingPage',
    slug: 'InvoiceLandingPage',
    createdAt: 'Just now',
    clicks: 1420,
  });

  // Recent history of links in this session
  const [history, setHistory] = useState([
    {
      id: '1',
      originalUrl: 'https://dribbble.com/shots/19953119-Invozo-Invoice-Landing-Page',
      shortUrl: 'https://short.link/InvoiceLandingPage',
      slug: 'InvoiceLandingPage',
      createdAt: 'Just now',
      clicks: 1420,
    },
    {
      id: '2',
      originalUrl: 'https://github.com/developer/project-showcase',
      shortUrl: 'https://short.link/FinanceHero',
      slug: 'FinanceHero',
      createdAt: '10 mins ago',
      clicks: 890,
    },
  ]);

  const [copiedLink, setCopiedLink] = useState(null);
  const [downloadedQr, setDownloadedQr] = useState(false);
  const canvasRef = useRef(null);

  // Render QR Code onto canvas whenever currentLink changes
  useEffect(() => {
    if (canvasRef.current && currentLink) {
      QRCode.toCanvas(
        canvasRef.current,
        currentLink.shortUrl || currentLink.originalUrl,
        {
          width: 170,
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
  }, [currentLink]);

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!originalUrl.trim()) {
      onToast('Please enter a valid URL');
      return;
    }

    let urlToShorten = originalUrl.trim();
    if (!urlToShorten.startsWith('http://') && !urlToShorten.startsWith('https://')) {
      urlToShorten = `https://${urlToShorten}`;
    }

    setIsGenerating(true);

    setTimeout(() => {
      // Generate slug or use custom
      const slug =
        customSlug.trim().replace(/[^a-zA-Z0-9-_]/g, '') ||
        Math.random().toString(36).substring(2, 8);

      const newShortUrl = `https://short.link/${slug}`;

      const newLink = {
        id: Date.now().toString(),
        originalUrl: urlToShorten,
        shortUrl: newShortUrl,
        slug,
        createdAt: 'Just now',
        clicks: 0,
      };

      setCurrentLink(newLink);
      setHistory((prev) => [newLink, ...prev.filter((item) => item.slug !== slug)]);
      setIsGenerating(false);
      setOriginalUrl('');
      setCustomSlug('');
      onToast('Short URL and QR Code generated successfully!');
    }, 400);
  };

  const handleCopy = (url) => {
    navigator.clipboard.writeText(url);
    setCopiedLink(url);
    onToast(`Copied ${url} to clipboard!`);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  const handleDownloadQr = () => {
    if (!currentLink) return;

    const downloadCanvas = document.createElement('canvas');
    downloadCanvas.width = 600;
    downloadCanvas.height = 600;

    QRCode.toCanvas(
      downloadCanvas,
      currentLink.shortUrl || currentLink.originalUrl,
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
        link.download = `qrcode-${currentLink.slug || 'link'}.png`;
        link.href = downloadCanvas.toDataURL('image/png');
        link.click();

        setDownloadedQr(true);
        onToast('QR Code downloaded as high-res PNG!');
        setTimeout(() => setDownloadedQr(false), 2000);
      }
    );
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setOriginalUrl(text);
        onToast('URL pasted from clipboard');
      }
    } catch {
      onToast('Clipboard access not granted');
    }
  };

  return (
    <div className="w-full space-y-8">
      {/* The Central Generator Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-[0_12px_45px_rgba(0,0,0,0.06)] relative overflow-hidden">
        {/* Subtle decorative glow in top corner */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-blue-100/40 via-indigo-50/20 to-transparent rounded-full blur-2xl -z-10 pointer-events-none"></div>

        {/* Box Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-[#1E6BFF] px-3 py-1 rounded-full text-xs font-semibold mb-2">
              <Sparkles size={13} />
              <span>URL Shortener & QR Maker</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              Shorten Links & Generate QR Code
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Paste your long destination URL below to get an optimized short link and instant QR code.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowCustomSlug(!showCustomSlug)}
            className="self-start sm:self-auto text-xs font-medium text-gray-600 hover:text-[#1E6BFF] bg-gray-50 hover:bg-blue-50/70 border border-gray-200/80 rounded-xl px-3 py-2 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Sliders size={14} />
            <span>{showCustomSlug ? 'Hide Custom Alias' : 'Customize Alias'}</span>
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Long URL Input */}
            <div className="relative flex-1">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <Link2 size={18} />
              </div>
              <input
                type="text"
                required
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                placeholder="https://example.com/very-long-product-campaign-link"
                className="w-full bg-[#F8FAFC] border border-gray-200 focus:border-[#1E6BFF] focus:bg-white focus:outline-none rounded-2xl pl-11 pr-20 py-3.5 text-sm text-gray-900 transition-all placeholder-gray-400 shadow-inner"
              />
              <button
                type="button"
                onClick={handlePaste}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 hover:text-[#1E6BFF] bg-white border border-gray-200 hover:border-blue-300 rounded-lg px-2.5 py-1.5 transition-all shadow-xs cursor-pointer"
                title="Paste from clipboard"
              >
                Paste
              </button>
            </div>

            {/* Generate Action Button */}
            <button
              type="submit"
              disabled={isGenerating}
              className="bg-[#1E6BFF] hover:bg-blue-600 active:scale-95 text-white font-semibold px-7 py-3.5 rounded-2xl transition-all shadow-[0_4px_16px_rgba(30,107,255,0.35)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 shrink-0"
            >
              {isGenerating ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <span>Generate</span>
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </div>

          {/* Optional Custom Slug / Alias */}
          {showCustomSlug && (
            <div className="p-4 bg-gray-50/80 rounded-2xl border border-gray-200/70 flex flex-col sm:flex-row items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-150">
              <span className="text-xs font-semibold text-gray-600 whitespace-nowrap">
                Custom Back-half:
              </span>
              <div className="flex items-center w-full sm:w-auto flex-1 bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs">
                <span className="text-gray-400 font-medium select-none">short.link/</span>
                <input
                  type="text"
                  value={customSlug}
                  onChange={(e) => setCustomSlug(e.target.value)}
                  placeholder="my-custom-name"
                  className="flex-1 bg-transparent border-none outline-none font-medium text-gray-800 ml-1 placeholder-gray-300"
                />
              </div>
              <span className="text-[11px] text-gray-400">Leave blank for auto-generated slug</span>
            </div>
          )}
        </form>

        {/* Generated Output Box Section */}
        {currentLink && (
          <div className="mt-8 pt-8 border-t border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Short URL Result Card (7 cols) */}
              <div className="lg:col-span-7 bg-[#F8FAFC] rounded-2xl p-6 border border-gray-200/80 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-green-700 bg-green-50 border border-green-200/80 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                      Short URL Ready
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock size={12} />
                      {currentLink.createdAt}
                    </span>
                  </div>

                  {/* Short Link Display & Copy Button */}
                  <div className="bg-white rounded-xl border border-gray-200 p-2 sm:p-3 flex items-center justify-between gap-3 shadow-xs">
                    <div className="min-w-0 flex items-center gap-2 pl-1">
                      <Link2 size={16} className="text-[#1E6BFF] shrink-0" />
                      <a
                        href={currentLink.shortUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm sm:text-base font-bold text-[#1E6BFF] hover:underline truncate"
                      >
                        {currentLink.shortUrl}
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(currentLink.shortUrl)}
                      className={`px-3.5 py-2 rounded-lg font-semibold text-xs flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                        copiedLink === currentLink.shortUrl
                          ? 'bg-green-600 text-white shadow-xs'
                          : 'bg-[#1E6BFF] hover:bg-blue-600 text-white shadow-xs'
                      }`}
                    >
                      {copiedLink === currentLink.shortUrl ? (
                        <>
                          <Check size={14} />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Original Target Destination */}
                  <div className="mt-4 space-y-1">
                    <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                      Redirects to
                    </span>
                    <p className="text-xs text-gray-600 truncate bg-white/60 p-2 rounded-lg border border-gray-100 font-mono">
                      {currentLink.originalUrl}
                    </p>
                  </div>
                </div>

                {/* Bottom Action Links */}
                <div className="mt-6 pt-4 border-t border-gray-200/60 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-800">{currentLink.clicks} clicks</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-gray-500">Fast 301 Redirect</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href={currentLink.shortUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#1E6BFF] hover:text-blue-700 font-semibold flex items-center gap-1"
                    >
                      <span>Visit</span>
                      <ExternalLink size={13} />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(currentLink.shortUrl)}
                      className="hover:text-gray-900 flex items-center gap-1 cursor-pointer"
                    >
                      <Share2 size={13} />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* QR Code Result Card (5 cols) */}
              <div className="lg:col-span-5 bg-[#F8FAFC] rounded-2xl p-6 border border-gray-200/80 flex flex-col items-center justify-between text-center">
                <div className="w-full flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-700">
                    QR Code
                  </span>
                  <span className="text-[11px] text-gray-400">Scan to open</span>
                </div>

                {/* QR Canvas Container with brand style */}
                <div className="relative p-3 bg-white rounded-2xl border border-gray-200/80 shadow-sm flex items-center justify-center my-2">
                  <canvas ref={canvasRef} className="w-[150px] h-[150px] rounded-lg block" />
                  {/* Decorative center blue accent dot matching design */}
                  <div className="absolute inset-0 m-auto w-4 h-4 bg-[#1E6BFF] rounded-full ring-2 ring-white pointer-events-none shadow-sm flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                </div>

                <p className="text-[11px] text-gray-500 mb-4 max-w-[200px]">
                  High error-correction QR code. Ready for digital displays or print.
                </p>

                {/* Download Button */}
                <button
                  type="button"
                  onClick={handleDownloadQr}
                  className="w-full bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300 active:scale-95 text-gray-800 text-xs font-semibold py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  {downloadedQr ? (
                    <>
                      <Check size={15} className="text-green-600" />
                      <span className="text-green-600">Saved PNG!</span>
                    </>
                  ) : (
                    <>
                      <Download size={15} className="text-gray-600" />
                      <span>Download QR (PNG)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Session Links History */}
      {history.length > 0 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-gray-900">Recent Generated Links</h3>
              <p className="text-xs text-gray-500">Links created during your current session</p>
            </div>
            {history.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setHistory([history[0]]);
                  onToast('Cleared previous history items');
                }}
                className="text-xs text-gray-400 hover:text-red-500 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Trash2 size={13} />
                <span>Clear history</span>
              </button>
            )}
          </div>

          <div className="divide-y divide-gray-100">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => setCurrentLink(item)}
                className={`py-3.5 px-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors cursor-pointer ${
                  currentLink?.id === item.id ? 'bg-blue-50/60' : 'hover:bg-gray-50'
                }`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-xs text-[#1E6BFF] hover:underline">
                      {item.shortUrl}
                    </span>
                    {currentLink?.id === item.id && (
                      <span className="text-[10px] bg-blue-100 text-[#1E6BFF] font-semibold px-2 py-0.5 rounded-full">
                        Active View
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 truncate max-w-md">{item.originalUrl}</p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(item.shortUrl);
                    }}
                    className="p-2 rounded-lg hover:bg-white text-gray-500 hover:text-[#1E6BFF] border border-transparent hover:border-gray-200 transition-all cursor-pointer"
                    title="Copy short link"
                  >
                    {copiedLink === item.shortUrl ? (
                      <Check size={14} className="text-green-600" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                  <a
                    href={item.shortUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-lg hover:bg-white text-gray-500 hover:text-gray-900 border border-transparent hover:border-gray-200 transition-all cursor-pointer"
                    title="Visit destination"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
