import InputBox from "../components/InputBox";
import RecommendationCards from "../components/RecommendationCards";
import { LoaderCircle, Bot } from "lucide-react";

function HomePage({
  formState, districts, onFieldChange, onSubmit, loading, errorMessage,
  result, activeFilter, onFilterChange,
}) {
  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-xl text-gray-900">Dashboard</h2>
          <p className="text-sm text-gray-400">Enter farm details and get AI recommendations</p>
        </div>
        <button
          type="button"
          onClick={onSubmit}
          disabled={loading}
          className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full
            bg-gradient-to-r from-brand-600 to-brand-500
            text-white font-semibold text-[13px]
            shadow-lg shadow-brand-500/25
            hover:shadow-xl hover:shadow-brand-500/30 hover:-translate-y-0.5
            disabled:opacity-60 disabled:cursor-wait disabled:hover:translate-y-0
            transition-all duration-200"
        >
          {loading ? <LoaderCircle size={16} className="spinner" /> : <Bot size={16} />}
          <span className="hidden sm:inline">{loading ? "Analyzing..." : "Generate Crop Recommendations"}</span>
          <span className="sm:hidden">{loading ? "..." : "Analyze"}</span>
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="animate-fade-in bg-gradient-to-br from-brand-50 to-white border border-brand-200 rounded-2xl p-8 text-center shadow-sm">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="loader-dot w-2.5 h-2.5 rounded-full bg-brand-500"></div>
            <div className="loader-dot w-2.5 h-2.5 rounded-full bg-brand-500"></div>
            <div className="loader-dot w-2.5 h-2.5 rounded-full bg-brand-500"></div>
          </div>
          <p className="font-display font-semibold text-brand-800 text-lg">Analyzing your farm conditions...</p>
          <p className="text-sm text-brand-600/80 mt-2">Fetching live weather data, evaluating 25 crops across 6 scoring factors</p>
        </div>
      )}

      {/* Input Form */}
      {!loading && (
        <InputBox formState={formState} districts={districts} onFieldChange={onFieldChange} />
      )}

      {/* Error */}
      {errorMessage && (
        <div className="animate-slide-up bg-red-50 border border-red-200 rounded-2xl px-5 py-4 text-red-700 text-sm flex items-start gap-3">
          <span className="text-red-400 text-lg mt-0.5">⚠️</span>
          <p>{errorMessage}</p>
        </div>
      )}

      {/* Results */}
      {!loading && (
        <RecommendationCards
          result={result}
          activeFilter={activeFilter}
          onFilterChange={onFilterChange}
        />
      )}
    </div>
  );
}

export default HomePage;
