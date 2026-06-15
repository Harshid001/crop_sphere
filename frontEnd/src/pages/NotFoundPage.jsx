import { useNavigate } from "react-router-dom";
import { Home, AlertTriangle } from "lucide-react";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[60vh] flex items-center justify-center animate-fade-in">
      <div className="text-center">
        <div className="w-20 h-20 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-6">
          <AlertTriangle size={36} className="text-amber-400" />
        </div>
        <h1 className="font-display font-bold text-4xl text-gray-900 mb-2">404</h1>
        <h2 className="font-display font-semibold text-lg text-gray-600 mb-4">Page Not Found</h2>
        <p className="text-sm text-gray-400 max-w-md mx-auto mb-6">
          The page you're looking for doesn't exist or has been moved. 
          Return to the dashboard to continue using AgriMind AI.
        </p>
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full
            bg-gradient-to-r from-brand-600 to-brand-500
            text-white font-semibold text-[13px]
            shadow-lg shadow-brand-500/25
            hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
        >
          <Home size={16} /> Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default NotFoundPage;
