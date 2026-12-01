import React, { useState } from 'react';
import {
  User,
  Key,
  Bell,
  Puzzle,
  Copy,
  Check,
  Save,
} from 'lucide-react';

export const SettingsPage = ({ onToast }) => {
  const [apiKeyCopied, setApiKeyCopied] = useState(false);
  const [name, setName] = useState('Maxbert Ross');
  const [email, setEmail] = useState('maxbert@example.com');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [spikeAlerts, setSpikeAlerts] = useState(true);

  const apiKey = 'sk_live_shortie_9938d9fa821c40ab21e902b7';

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setApiKeyCopied(true);
    onToast('Copied API Key to clipboard!');
    setTimeout(() => setApiKeyCopied(false), 2000);
  };

  const handleSave = (e) => {
    e.preventDefault();
    onToast('Settings saved successfully!');
  };

  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
        <h2 className="text-xl font-bold text-gray-900">Account & Workspace Settings</h2>
        <p className="text-xs text-gray-500 mt-1">
          Manage your personal profile, developers API access, integrations, and notification preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form: Profile & Notifications (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleSave} className="bg-white rounded-3xl p-7 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-5">
            <div className="flex items-center gap-2">
              <User size={18} className="text-[#1E6BFF]" />
              <h3 className="text-base font-bold text-gray-900 tracking-wide uppercase">
                Profile Details
              </h3>
            </div>

            <div className="flex items-center gap-4 py-2">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md bg-blue-100">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80"
                  alt="Maxbert avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-bold text-xs text-gray-900">Profile Photo</p>
                <p className="text-[11px] text-gray-400">JPG, PNG under 2MB</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#1E6BFF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#1E6BFF]"
                />
              </div>
            </div>

            {/* Notification Preferences */}
            <div className="pt-4 border-t border-gray-100 space-y-3">
              <div className="flex items-center gap-2">
                <Bell size={16} className="text-gray-500" />
                <h4 className="text-xs font-bold text-gray-900">Email Notifications</h4>
              </div>

              <label className="flex items-center justify-between text-xs text-gray-700 p-3 bg-gray-50 rounded-xl cursor-pointer">
                <span>Weekly traffic digest & analytics summary</span>
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="w-4 h-4 text-[#1E6BFF] rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between text-xs text-gray-700 p-3 bg-gray-50 rounded-xl cursor-pointer">
                <span>Instant alert on sudden link click spikes (+100 clicks/hr)</span>
                <input
                  type="checkbox"
                  checked={spikeAlerts}
                  onChange={(e) => setSpikeAlerts(e.target.checked)}
                  className="w-4 h-4 text-[#1E6BFF] rounded cursor-pointer"
                />
              </label>
            </div>

            <button
              type="submit"
              className="bg-[#1E6BFF] hover:bg-blue-600 text-white text-xs font-semibold px-5 py-2.5 rounded-xl shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Save size={14} />
              <span>Save Changes</span>
            </button>
          </form>
        </div>

        {/* Right Form: API Keys & Integrations (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* API Key */}
          <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-4">
            <div className="flex items-center gap-2">
              <Key size={18} className="text-[#1E6BFF]" />
              <h3 className="text-base font-bold text-gray-900 tracking-wide uppercase">
                Developer API Key
              </h3>
            </div>
            <p className="text-xs text-gray-500">
              Use this key to shorten links programmatically via the Shortie REST API.
            </p>

            <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-mono">
              <span className="truncate flex-1 text-gray-700">{apiKey}</span>
              <button
                type="button"
                onClick={handleCopyKey}
                className="text-xs text-[#1E6BFF] font-semibold flex items-center gap-1 ml-2 cursor-pointer"
              >
                {apiKeyCopied ? <Check size={14} /> : <Copy size={14} />}
                <span>{apiKeyCopied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Integrations */}
          <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-4">
            <div className="flex items-center gap-2">
              <Puzzle size={18} className="text-[#1E6BFF]" />
              <h3 className="text-base font-bold text-gray-900 tracking-wide uppercase">
                Connected Apps
              </h3>
            </div>

            <div className="space-y-2.5">
              {[
                { name: 'Google Chrome Extension', desc: '1-click link shortening from any tab', connected: true },
                { name: 'Zapier Webhook', desc: 'Auto-sync links to Google Sheets & CRM', connected: true },
                { name: 'Slack Bot', desc: 'Post instant stats to team channels', connected: false },
              ].map((app) => (
                <div
                  key={app.name}
                  className="flex items-center justify-between p-3.5 rounded-xl border border-gray-100 bg-gray-50/70"
                >
                  <div>
                    <p className="font-bold text-xs text-gray-900">{app.name}</p>
                    <p className="text-[11px] text-gray-400">{app.desc}</p>
                  </div>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                      app.connected
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {app.connected ? 'Active' : 'Connect'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
