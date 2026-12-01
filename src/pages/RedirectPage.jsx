import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { NanoLinkLogo } from '../components/NanoLinkLogo.jsx';

export const RedirectPage = ({ urls, onVisitShortCode }) => {
  const { shortCode } = useParams();
  const [errorState, setErrorState] = useState('');

  useEffect(() => {
    const match = urls.find((item) => item.shortCode === shortCode);
    if (!match) {
      setErrorState('This shortened link does not exist or has been deleted.');
      return;
    }
    if (match.status === 'blocked') {
      setErrorState('This shortened link has been blocked by an administrator.');
      return;
    }

    onVisitShortCode(shortCode);
    window.location.replace(match.originalUrl);
  }, [shortCode]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center">
      <NanoLinkLogo />
      <div className="mt-8 bg-white rounded-2xl border border-slate-200/70 shadow-xs p-8 max-w-md w-full">
        {errorState ? (
          <>
            <div className="w-11 h-11 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={22} />
            </div>
            <h1 className="text-lg font-bold text-slate-900">Link Unavailable</h1>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">{errorState}</p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to NanoLink</span>
            </Link>
          </>
        ) : (
          <p className="text-sm font-medium text-slate-600">Redirecting to destination...</p>
        )}
      </div>
    </div>
  );
};
