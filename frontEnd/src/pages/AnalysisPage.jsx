import RecommendationCards from "../components/RecommendationCards";
import { Zap, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

function AnalysisPage({ result, activeFilter, onFilterChange }) {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-xl text-gray-900">Crop Analysis</h2>
          <p className="text-sm text-gray-400">Detailed results from your most recent analysis</p>
        </div>
        {!result && (
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 text-brand-600 text-[13px] font-medium hover:bg-brand-100 transition-colors"
          >
            <ArrowLeft size={14} /> Go to Dashboard
          </button>
        )}
      </div>

      {result ? (
        <RecommendationCards
          result={result}
          activeFilter={activeFilter}
          onFilterChange={onFilterChange}
        />
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200/70 p-10 text-center shadow-sm">
          <Zap size={32} className="text-gray-300 mx-auto mb-3" />
          <h3 className="font-display font-semibold text-gray-700 mb-2">No Analysis Results</h3>
          <p className="text-sm text-gray-400 max-w-md mx-auto">
            Run a crop analysis from the Dashboard first to see your top 3 recommendations, 
            score breakdowns, and weather data here.
          </p>
        </div>
      )}
    </div>
  );
}

export default AnalysisPage;
