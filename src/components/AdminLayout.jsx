import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Link2, LayoutDashboard, LogOut, Menu, X, ShieldCheck } from 'lucide-react';
import { NanoLinkLogo } from './NanoLinkLogo.jsx';

export const AdminLayout = ({ user, onLogoutClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navTabs = [
    {
      to: '/admin/shortener',
      label: 'URL Shortener',
      icon: Link2,
    },
    {
      to: '/admin/dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
  ];

  const renderSidebarContent = () => (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between px-2 mb-8">
          <NanoLinkLogo />
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-[#2563EB] border border-blue-100 px-2 py-0.5 rounded-full">
            <ShieldCheck size={11} />
            Admin
          </span>
        </div>

        {/* Exactly Two Sidebar Tabs: Single Page & Admin Dashboard */}
        <nav className="space-y-1.5">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-[0_4px_14px_rgba(37,99,235,0.3)]'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Admin Profile & Logout */}
      <div className="pt-4 border-t border-slate-100 space-y-2">
        <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-slate-50 border border-slate-100">
          <div className="w-9 h-9 rounded-full bg-blue-100 text-[#2563EB] flex items-center justify-center font-bold text-xs shrink-0">
            {user?.name?.charAt(0).toUpperCase() || 'A'}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 truncate">{user?.name}</p>
            <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogoutClick}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
        >
          <LogOut size={15} />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col bg-white border-r border-slate-200/70 px-4 py-6 shrink-0 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-64 max-w-[80vw] bg-white h-full px-4 py-6 z-10 shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-5 right-4 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Bar */}
        <header className="md:hidden h-14 bg-white border-b border-slate-200/70 px-4 flex items-center justify-between sticky top-0 z-30">
          <NanoLinkLogo size="sm" />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </header>

        <div className="flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
