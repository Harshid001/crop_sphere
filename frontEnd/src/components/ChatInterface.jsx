import { Link, useLocation } from "react-router-dom";
import {
  Sprout, Menu, X, Clock, ChevronRight, CloudSun, Zap, BarChart3, RefreshCw, Shield,
  Home, User, History, FlaskConical,
} from "lucide-react";

const navItems = [
  { icon: <Home size={15} />, label: "Dashboard", path: "/", desc: "Home" },
  { icon: <User size={15} />, label: "Farmer Profile", path: "/profile", desc: "Account overview" },
  { icon: <CloudSun size={15} />, label: "Live Weather", path: "/weather", desc: "Open-Meteo API" },
  { icon: <Zap size={15} />, label: "Smart Scoring", path: "/scoring", desc: "6-factor algorithm" },
  { icon: <BarChart3 size={15} />, label: "25 Crops DB", path: "/crops", desc: "Cost & yield data" },
  { icon: <RefreshCw size={15} />, label: "Crop Rotation", path: "/rotation", desc: "Rotation rules" },
  { icon: <Shield size={15} />, label: "Risk Analysis", path: "/risk", desc: "Weather + market" },
  { icon: <History size={15} />, label: "History", path: "/history", desc: "Past sessions" },
  { icon: <FlaskConical size={15} />, label: "Analysis", path: "/analysis", desc: "Results view" },
];

function ChatInterface({ sidebarOpen, onToggleSidebar, sessions, onSelectSession, children }) {
  const location = useLocation();

  return (
    <div className="flex min-h-screen">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onToggleSidebar} />
      )}

      {/* ===== SIDEBAR ===== */}
      <aside className={`
        fixed lg:sticky top-0 left-0 z-50 h-screen w-[300px]
        bg-brand-950 text-white flex flex-col
        border-r border-brand-900/50
        transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        sidebar-scroll overflow-y-auto
      `}>
        {/* Sidebar Header */}
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/25">
                <Sprout size={20} />
              </div>
              <div>
                <h1 className="font-display font-bold text-lg leading-tight">AgriMind AI</h1>
                <p className="text-[11px] text-brand-300/70 tracking-wide uppercase">Crop Intelligence</p>
              </div>
            </Link>
            <button onClick={onToggleSidebar} className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 text-brand-300">
              <X size={18} />
            </button>
          </div>

          {/* Navigation items */}
          <div className="space-y-1 mt-5">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => { if (sidebarOpen) onToggleSidebar(); }}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors group ${
                    isActive
                      ? "bg-white/[0.08] border border-brand-700"
                      : "hover:bg-white/[0.04] border border-transparent"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    isActive
                      ? "bg-brand-500/20 text-brand-300"
                      : "bg-white/[0.06] text-brand-400 group-hover:text-brand-300"
                  }`}>
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className={`text-[13px] font-medium leading-tight ${isActive ? "text-white" : "text-brand-100"}`}>{item.label}</p>
                    <p className="text-[11px] text-brand-400 leading-tight">{item.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Session History */}
        <div className="flex-1 px-4 pb-2">
          <div className="flex items-center gap-2 px-2 mb-3 mt-2">
            <Clock size={13} className="text-brand-500" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-500">Recent Plans</span>
          </div>

          {sessions.length === 0 ? (
            <div className="px-3 py-4 text-center">
              <p className="text-[12px] text-brand-600">No sessions yet</p>
              <p className="text-[11px] text-brand-700 mt-1">Run your first analysis above</p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {sessions.map((session) => (
                <button
                  key={session.id}
                  onClick={() => onSelectSession(session)}
                  className="w-full text-left px-3 py-3 rounded-xl hover:bg-white/[0.06] transition-all group border border-transparent hover:border-brand-800"
                >
                  <div className="flex items-center justify-between">
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-brand-200 truncate">
                        {session.district}, {session.state}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] text-brand-400">{session.topCrop}</span>
                        <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-brand-500/15 text-brand-400 font-medium">
                          {session.score}/100
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[10px] text-brand-500">{session.timestamp}</span>
                      <ChevronRight size={14} className="text-brand-600" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-brand-900/40">
          <div className="text-center">
            <p className="text-[11px] text-brand-500 font-medium">Built for Indian Farmers 🇮🇳</p>
            <p className="text-[10px] text-brand-700 mt-0.5">Powered by Open-Meteo Weather API</p>
          </div>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-gray-200/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button onClick={onToggleSidebar} className="lg:hidden p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors">
                <Menu size={20} />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20 lg:hidden">
                  <Sprout size={17} />
                </div>
                <div className="hidden sm:block">
                  <h2 className="font-display font-bold text-gray-900 text-[15px] leading-tight">AgriMind AI</h2>
                  <p className="text-[12px] text-gray-400">AI-powered crop decision support</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area — renders routed page */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </div>
      </main>
    </div>
  );
}

export default ChatInterface;
