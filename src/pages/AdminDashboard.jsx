import React, { useState } from 'react';
import {
  Users,
  Link2,
  MousePointerClick,
  ShieldCheck,
  Search,
  Ban,
  CheckCircle2,
  Trash2,
  Copy,
  ExternalLink,
  Shield,
} from 'lucide-react';

export const AdminDashboard = ({
  currentUser,
  users,
  urls,
  onToggleUserStatus,
  onToggleUserRole,
  onDeleteUser,
  onToggleUrlStatus,
  onDeleteUrl,
  onVisitShortCode,
  onToast,
}) => {
  const [section, setSection] = useState('urls');
  const [searchQuery, setSearchQuery] = useState('');

  const originHost =
    typeof window !== 'undefined' ? window.location.host : 'nanolink.app';
  const originBase =
    typeof window !== 'undefined' ? window.location.origin : 'https://nanolink.app';

  const totalClicks = urls.reduce((acc, item) => acc + (item.clicks || 0), 0);
  const activeUsersCount = users.filter((u) => u.status === 'active').length;

  const query = searchQuery.trim().toLowerCase();

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query) ||
      u.email.toLowerCase().includes(query) ||
      u.role.toLowerCase().includes(query),
  );

  const filteredUrls = urls.filter(
    (u) =>
      u.shortCode.toLowerCase().includes(query) ||
      u.originalUrl.toLowerCase().includes(query) ||
      (u.ownerEmail || 'guest').toLowerCase().includes(query),
  );

  const stats = [
    {
      label: 'Total Users',
      value: users.length,
      sub: `${activeUsersCount} active`,
      icon: Users,
    },
    {
      label: 'Shortened URLs',
      value: urls.length,
      sub: `${urls.filter((u) => u.status === 'active').length} active`,
      icon: Link2,
    },
    {
      label: 'Total Clicks',
      value: totalClicks.toLocaleString(),
      sub: 'Across all links',
      icon: MousePointerClick,
    },
    {
      label: 'Admin Accounts',
      value: users.filter((u) => u.role === 'admin').length,
      sub: 'Platform managers',
      icon: ShieldCheck,
    },
  ];

  const handleCopyUrl = (shortCode) => {
    navigator.clipboard.writeText(`${originBase}/r/${shortCode}`);
    onToast(`Copied ${originHost}/r/${shortCode}`);
  };

  return (
    <div className="p-6 sm:p-8 max-w-6xl mx-auto space-y-6">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            View and manage registered users and all shortened URLs across NanoLink.
          </p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">{stat.label}</span>
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                  <Icon size={16} />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-slate-900 mt-2.5">{stat.value}</p>
              <p className="text-[11px] text-slate-400 mt-1">{stat.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Management Panel */}
      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-xs overflow-hidden">
        {/* Controls Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Sub-Tabs: Shortened URLs & Users */}
          <div className="inline-flex p-1 bg-slate-100 rounded-xl self-start">
            <button
              type="button"
              onClick={() => setSection('urls')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                section === 'urls'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Link2 size={14} />
              <span>Shortened URLs ({urls.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setSection('users')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                section === 'users'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Users size={14} />
              <span>Users ({users.length})</span>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                section === 'urls'
                  ? 'Search slug, destination, or owner...'
                  : 'Search name, email, or role...'
              }
              className="w-full bg-[#F8FAFC] border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-800 placeholder-slate-400"
            />
          </div>
        </div>

        {/* Shortened URLs Table */}
        {section === 'urls' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-5">Short URL</th>
                  <th className="py-3 px-4">Destination</th>
                  <th className="py-3 px-4">Owner</th>
                  <th className="py-3 px-4">Clicks</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredUrls.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-slate-400">
                      No shortened URLs match your search.
                    </td>
                  </tr>
                ) : (
                  filteredUrls.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-[#2563EB] whitespace-nowrap">
                        <a
                          href={`/r/${item.shortCode}`}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onVisitShortCode?.(item.shortCode)}
                          className="hover:underline"
                        >
                          /r/{item.shortCode}
                        </a>
                      </td>
                      <td className="py-3.5 px-4 max-w-xs">
                        <p className="text-slate-600 truncate" title={item.originalUrl}>
                          {item.originalUrl}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                        {item.ownerEmail || 'Guest'}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-800 whitespace-nowrap">
                        {item.clicks.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                            item.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-red-50 text-red-600'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleCopyUrl(item.shortCode)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 cursor-pointer"
                            title="Copy link"
                          >
                            <Copy size={14} />
                          </button>
                          <a
                            href={`/r/${item.shortCode}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => onVisitShortCode?.(item.shortCode)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                            title="Open link"
                          >
                            <ExternalLink size={14} />
                          </a>
                          <button
                            type="button"
                            onClick={() => onToggleUrlStatus(item.id)}
                            className={`p-1.5 rounded-lg cursor-pointer ${
                              item.status === 'active'
                                ? 'text-slate-400 hover:text-amber-600 hover:bg-amber-50'
                                : 'text-emerald-600 hover:bg-emerald-50'
                            }`}
                            title={item.status === 'active' ? 'Block URL' : 'Activate URL'}
                          >
                            {item.status === 'active' ? (
                              <Ban size={14} />
                            ) : (
                              <CheckCircle2 size={14} />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteUrl(item.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                            title="Delete URL"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Users Management Table */}
        {section === 'users' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-5">User</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Links</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-slate-400">
                      No users match your search.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => {
                    const isSelf = currentUser?.id === u.id;
                    const userLinksCount = urls.filter(
                      (url) => url.userId === u.id || url.ownerEmail === u.email,
                    ).length;

                    return (
                      <tr key={u.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-[#2563EB] flex items-center justify-center font-bold text-xs shrink-0">
                              {u.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-semibold text-slate-900">
                                {u.name}
                                {isSelf && (
                                  <span className="ml-1.5 text-[10px] font-medium text-[#2563EB]">
                                    (You)
                                  </span>
                                )}
                              </p>
                              <p className="text-[11px] text-slate-400">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                              u.role === 'admin'
                                ? 'bg-blue-50 text-[#2563EB]'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-slate-700 whitespace-nowrap">
                          {userLinksCount}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                              u.status === 'active'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-red-50 text-red-600'
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              disabled={isSelf}
                              onClick={() => onToggleUserRole(u.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                              title={
                                u.role === 'admin' ? 'Demote to user' : 'Promote to admin'
                              }
                            >
                              <Shield size={14} />
                            </button>
                            <button
                              type="button"
                              disabled={isSelf}
                              onClick={() => onToggleUserStatus(u.id)}
                              className={`p-1.5 rounded-lg disabled:opacity-35 disabled:pointer-events-none cursor-pointer ${
                                u.status === 'active'
                                  ? 'text-slate-400 hover:text-amber-600 hover:bg-amber-50'
                                  : 'text-emerald-600 hover:bg-emerald-50'
                              }`}
                              title={u.status === 'active' ? 'Block user' : 'Unblock user'}
                            >
                              {u.status === 'active' ? (
                                <Ban size={14} />
                              ) : (
                                <CheckCircle2 size={14} />
                              )}
                            </button>
                            <button
                              type="button"
                              disabled={isSelf}
                              onClick={() => onDeleteUser(u.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                              title="Delete user"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
