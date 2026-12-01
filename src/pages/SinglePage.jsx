import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import {
  Globe,
  Link2,
  ArrowRight,
  Sparkles,
  LogIn,
  UserPlus,
  LogOut,
  Copy,
  Check,
  ExternalLink,
  Download,
  Trash2,
  QrCode,
  MousePointerClick,
  Clock,
} from 'lucide-react';
import { NanoLinkLogo } from '../components/NanoLinkLogo.jsx';
import axios from 'axios';
import { BASE_URL } from '../constant.js';

export const SinglePage = ({
  user,
  urls,
  embedded = false,
  onOpenAuth,
  onLogoutClick,
  onUrlCreated,
  onDeleteUrl,
  onVisitShortCode,
  onToast,
}) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeResult, setActiveResult] = useState(null);
  const [showQrId, setShowQrId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const canvasRef = useRef(null);

  const getShortUrl = (item) =>
    item.shortUrl || `${BASE_URL}/${item.shortCode}`;

  const formatDisplayUrl = (fullUrl) =>
    fullUrl.replace(/^https?:\/\//, '');

  const formatExpiry = (isoDate) => {
    if (!isoDate) return '';
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Filter links belonging to the logged-in user (or guest links created in this browser)
  const userUrls = user
    ? urls.filter((item) => item.userId === user.id || item.ownerEmail === user.email)
    : urls.filter((item) => item.userId === null);

  useEffect(() => {
    const target = activeResult || userUrls.find((u) => (u.id || u._id) === showQrId);
    if (canvasRef.current && target) {
      const fullShortUrl = getShortUrl(target);
      QRCode.toCanvas(
        canvasRef.current,
        fullShortUrl,
        {
          width: 140,
          margin: 1,
          color: { dark: '#0f172a', light: '#ffffff' },
          errorCorrectionLevel: 'H',
        },
        () => {},
      );
    }
  }, [activeResult, showQrId, userUrls]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    let urlToShorten = originalUrl.trim();
    if (!urlToShorten) {
      setErrorMsg('Please provide a URL');
      return;
    }
    if (!/^https?:\/\//i.test(urlToShorten)) {
      urlToShorten = `https://${urlToShorten}`;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post(
        `${BASE_URL}/api/shorten`,
        { originalUrl: urlToShorten },
        { withCredentials: true },
      );

      const data = response.data?.data;
      if (!response.data?.success || !data?.shortCode) {
        setErrorMsg(response.data?.message || 'Unexpected response from server.');
        return;
      }

      const created = {
        id: data.shortCode,
        originalUrl: data.originalUrl,
        shortCode: data.shortCode,
        shortUrl: data.shortUrl || `${BASE_URL}/${data.shortCode}`,
        expiresAt: data.expiresAt,
        clicks: data.clicks ?? 0,
        status: data.status || 'active',
        userId: user ? user.id : null,
        ownerEmail: user ? user.email : null,
      };

      setActiveResult(created);
      setShowQrId(created.id);
      onUrlCreated?.(created);
      onToast?.(response.data?.message || 'URL shortened successfully');
      setOriginalUrl('');
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        'Could not shorten URL.';
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = (item) => {
    const fullShortUrl = getShortUrl(item);
    navigator.clipboard.writeText(fullShortUrl);
    setCopiedId(item.id);
    onToast?.(`Copied ${formatDisplayUrl(fullShortUrl)}`);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleDownloadQr = (item) => {
    const fullShortUrl = getShortUrl(item);
    const canvas = document.createElement('canvas');
    QRCode.toCanvas(
      canvas,
      fullShortUrl,
      {
        width: 512,
        margin: 2,
        color: { dark: '#0f172a', light: '#ffffff' },
        errorCorrectionLevel: 'H',
      },
      () => {
        const anchor = document.createElement('a');
        anchor.download = `nanolink-${item.shortCode}.png`;
        anchor.href = canvas.toDataURL('image/png');
        anchor.click();
        onToast?.('QR code downloaded!');
      },
    );
  };

  const qrTarget = activeResult || userUrls.find((u) => (u.id || u._id) === showQrId);

  return (
    <div
      className={`${
        embedded ? 'min-h-full' : 'min-h-screen'
      } w-full bg-[#F8FAFC] text-slate-900 flex flex-col`}
    >
      {/* Top Header (matches reference photo with Sign up & Log in buttons) */}
      {!embedded && (
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
            <NanoLinkLogo />

            <div className="flex items-center gap-2.5">
              {user ? (
                <div className="flex items-center gap-3 bg-slate-50 border border-slate-200/80 rounded-xl py-1.5 px-3">
                  <div className="w-7 h-7 rounded-full bg-blue-100 text-[#2563EB] flex items-center justify-center font-bold text-xs">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-semibold text-slate-900 leading-none">
                      {user.name}
                    </p>
                    <p className="text-[10px] text-slate-500 leading-none mt-0.5 max-w-[140px] truncate">
                      {user.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onLogoutClick}
                    className="text-slate-400 hover:text-red-600 p-1 rounded-lg transition-colors cursor-pointer"
                    title="Log out"
                  >
                    <LogOut size={15} />
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('login')}
                    className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 bg-white transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <LogIn size={15} />
                    <span>Log in</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signup')}
                    className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] transition-all shadow-[0_2px_10px_rgba(37,99,235,0.28)] flex items-center gap-1.5 cursor-pointer"
                  >
                    <UserPlus size={15} />
                    <span>Sign up</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </header>
      )}

      {/* Main Centered Hero & Shortener Card */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 flex flex-col items-center">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 bg-[#EEF4FF] border border-[#DCE7FF] px-4 py-1.5 rounded-full text-xs font-medium text-[#2563EB] mb-6">
          <Sparkles size={13} />
          <span>Fast, free, and reliable URL shortening</span>
        </div>

        {/* Hero Heading */}
        <h1 className="text-center text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
          Shorten URLs,
          <span className="block text-[#2563EB] mt-1">Track every click</span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-center text-sm sm:text-base text-slate-500 max-w-xl mt-4 leading-relaxed">
          Create short, memorable links in seconds. Monitor analytics and manage all your links from one clean dashboard.
        </p>

        {/* Central White Shortener Card (matches photo) */}
        <div className="w-full max-w-xl mt-9 bg-white rounded-2xl p-5 sm:p-6 border border-slate-100 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Long URL Input */}
            <div className="relative">
              <Globe
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={originalUrl}
                onChange={(e) => {
                  setOriginalUrl(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Paste your long URL here..."
                className="w-full bg-[#F8FAFC] border border-slate-200/80 focus:border-[#2563EB] focus:bg-white focus:outline-none rounded-xl pl-11 pr-4 py-3 text-sm text-slate-800 placeholder-slate-400 transition-all"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-red-600 font-medium px-1">{errorMsg}</p>
            )}

            {/* Primary CTA Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.99] text-white font-semibold py-3.5 px-6 rounded-xl text-sm transition-all shadow-[0_4px_14px_rgba(37,99,235,0.3)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isSubmitting ? (
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Link2 size={16} />
                  <span>Shorten URL</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Guest Prompt Under Card */}
        {!user && (
          <p className="mt-4 text-xs text-slate-400 text-center">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="text-slate-500 hover:text-[#2563EB] underline underline-offset-2 transition-colors cursor-pointer"
            >
              Sign in
            </button>{' '}
            to save and manage your links
          </p>
        )}

        {/* Active Result / QR Preview Card */}
        {qrTarget && (
          <div className="w-full max-w-xl mt-7 bg-white rounded-2xl p-5 border border-blue-100 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="min-w-0 flex-1 w-full">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Short Link Ready
                </span>
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <MousePointerClick size={12} />
                  {qrTarget.clicks} clicks
                </span>
                {qrTarget.expiresAt && (
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Clock size={12} />
                    Expires {formatExpiry(qrTarget.expiresAt)}
                  </span>
                )}
              </div>

              <a
                href={getShortUrl(qrTarget)}
                target="_blank"
                rel="noreferrer"
                onClick={() => onVisitShortCode?.(qrTarget.shortCode)}
                className="text-sm font-bold text-[#2563EB] hover:underline break-all"
              >
                {getShortUrl(qrTarget)}
              </a>

              <p className="text-xs text-slate-400 truncate mt-1">
                {qrTarget.originalUrl}
              </p>

              <div className="flex flex-wrap items-center gap-2 mt-3.5">
                <button
                  type="button"
                  onClick={() => handleCopy(qrTarget)}
                  className="px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === qrTarget.id ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedId === qrTarget.id ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadQr(qrTarget)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={13} />
                  <span>QR PNG</span>
                </button>
              </div>
            </div>

            <div className="p-2 bg-slate-50 rounded-xl border border-slate-200/80 shrink-0">
              <canvas ref={canvasRef} className="w-[112px] h-[112px] rounded-md block" />
            </div>
          </div>
        )}

        {/* User's Saved Links List */}
        {userUrls.length > 0 && (
          <div className="w-full max-w-xl mt-7 bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                {user ? 'Your Shortened Links' : 'Session Links'}
              </h2>
              <span className="text-[11px] font-medium text-slate-400">
                {userUrls.length} {userUrls.length === 1 ? 'link' : 'links'}
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {userUrls.map((item) => (
                <div
                  key={item.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <a
                        href={getShortUrl(item)}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onVisitShortCode?.(item.shortCode)}
                        className="text-xs font-bold text-[#2563EB] hover:underline truncate"
                      >
                        {formatDisplayUrl(getShortUrl(item))}
                      </a>
                      {item.status === 'blocked' && (
                        <span className="text-[10px] font-semibold bg-red-50 text-red-600 px-2 py-0.5 rounded-full">
                          Blocked
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">
                      {item.originalUrl}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-md mr-1">
                      {item.clicks} clicks
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 transition-colors cursor-pointer"
                      title="Copy short URL"
                    >
                      {copiedId === item.id ? (
                        <Check size={14} className="text-emerald-600" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveResult(item);
                        setShowQrId(item.id);
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 transition-colors cursor-pointer"
                      title="Show QR code"
                    >
                      <QrCode size={14} />
                    </button>
                    <a
                      href={getShortUrl(item)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => onVisitShortCode?.(item.shortCode)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                      title="Visit destination"
                    >
                      <ExternalLink size={14} />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteUrl(item.id);
                        if (activeResult?.id === item.id) setActiveResult(null);
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Delete link"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {!embedded && (
        <footer className="border-t border-slate-200/70 bg-white/70 py-5 text-xs text-slate-400">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-700">
                Nano<span className="text-[#2563EB]">Link</span>
              </span>
              <span>— Fast, free, and reliable URL shortening</span>
            </div>
            <p>© {new Date().getFullYear()} NanoLink. All rights reserved.</p>
          </div>
        </footer>
      )}
    </div>
  );
};
