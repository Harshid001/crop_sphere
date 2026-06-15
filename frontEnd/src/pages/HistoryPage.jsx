import { Clock, MapPin, Sprout, ChevronRight, Trash2 } from "lucide-react";

function HistoryPage({ sessions, onSelectSession }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display font-bold text-xl text-gray-900">Session History</h2>
        <p className="text-sm text-gray-400">Previous analyses — click any to view its results</p>
      </div>

      {sessions.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200/70 p-10 text-center shadow-sm">
          <Clock size={32} className="text-gray-300 mx-auto mb-3" />
          <h3 className="font-display font-semibold text-gray-700 mb-2">No Sessions Yet</h3>
          <p className="text-sm text-gray-400 max-w-md mx-auto">
            Run your first crop analysis from the Dashboard. Each analysis is saved here for quick reference.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map((session, index) => (
            <button
              key={session.id}
              onClick={() => onSelectSession(session)}
              className="w-full text-left bg-white rounded-2xl border border-gray-200/70 p-5 shadow-sm
                hover:shadow-md hover:border-brand-200 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 flex-shrink-0">
                    <Sprout size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin size={12} className="text-gray-400" />
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {session.district}, {session.state}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[12px] text-gray-500">Top: <strong className="text-brand-600">{session.topCrop}</strong></span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-brand-50 text-brand-600 font-medium">
                        {session.score}/100
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-400 group-hover:text-brand-500 transition-colors">
                  <span className="text-[11px]">{session.timestamp}</span>
                  <ChevronRight size={16} />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default HistoryPage;
