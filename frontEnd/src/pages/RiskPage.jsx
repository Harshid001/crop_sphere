import { Shield, CloudRain, TrendingUp, AlertTriangle, CheckCircle, Info } from "lucide-react";

function RiskBadge({ level }) {
  const styles = {
    Low: "bg-green-50 text-green-700 border-green-200",
    Medium: "bg-amber-50 text-amber-700 border-amber-200",
    High: "bg-red-50 text-red-700 border-red-200",
  };
  return (
    <span className={`inline-flex items-center gap-1 text-[12px] font-semibold px-3 py-1 rounded-full border ${styles[level] || styles.Medium}`}>
      {level === "Low" && <CheckCircle size={12} />}
      {level === "Medium" && <AlertTriangle size={12} />}
      {level === "High" && <AlertTriangle size={12} />}
      {level} Risk
    </span>
  );
}

function RiskPage({ result }) {
  const hasResult = result && result.top_crops && result.top_crops.length > 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display font-bold text-xl text-gray-900">Risk Analysis</h2>
        <p className="text-sm text-gray-400">Weather and market risk assessment for your farm</p>
      </div>

      {!hasResult ? (
        <div className="bg-white rounded-2xl border border-gray-200/70 p-10 text-center shadow-sm">
          <Shield size={32} className="text-gray-300 mx-auto mb-3" />
          <h3 className="font-display font-semibold text-gray-700 mb-2">No Analysis Data Yet</h3>
          <p className="text-sm text-gray-400 max-w-md mx-auto">
            Run a crop analysis from the Dashboard first to see risk assessment for your recommended crops.
          </p>
        </div>
      ) : (
        <>
          {/* Overall Risk Summary */}
          <div className="bg-gradient-to-br from-brand-50/50 to-white rounded-2xl border border-brand-100 p-6 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600">
                <Shield size={16} />
              </div>
              <h3 className="font-display font-semibold text-sm text-gray-900">Overall Risk Summary</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {result.top_crops.map((crop) => (
                <div key={crop.crop} className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-gray-100">
                  <span className="text-sm font-medium text-gray-800">{crop.crop}</span>
                  <RiskBadge level={crop.risk_level} />
                </div>
              ))}
            </div>
          </div>

          {/* Weather Risk */}
          <div className="bg-white rounded-2xl border border-gray-200/70 p-5 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                <CloudRain size={16} />
              </div>
              <h3 className="font-display font-semibold text-sm text-gray-900">Weather Risk</h3>
            </div>
            <div className="space-y-3">
              {result.top_crops.map((crop) => {
                const weatherScore = crop.details?.weather_score || 0;
                const riskLevel = weatherScore >= 75 ? "Low" : weatherScore >= 50 ? "Medium" : "High";
                return (
                  <div key={crop.crop} className="flex items-center justify-between bg-surface-100 rounded-xl p-3.5 border border-gray-100">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{crop.crop}</p>
                      <p className="text-[11px] text-gray-400">Weather score: {weatherScore}%</p>
                    </div>
                    <RiskBadge level={riskLevel} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Market Risk */}
          <div className="bg-white rounded-2xl border border-gray-200/70 p-5 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
                <TrendingUp size={16} />
              </div>
              <h3 className="font-display font-semibold text-sm text-gray-900">Market Risk</h3>
            </div>
            <div className="space-y-3">
              {result.top_crops.map((crop) => {
                const profitScore = crop.details?.profitability_score || 0;
                const riskLevel = profitScore >= 75 ? "Low" : profitScore >= 50 ? "Medium" : "High";
                return (
                  <div key={crop.crop} className="flex items-center justify-between bg-surface-100 rounded-xl p-3.5 border border-gray-100">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{crop.crop}</p>
                      <p className="text-[11px] text-gray-400">
                        Profitability: {profitScore}% · Market: ₹{(crop.crop_info?.market_price || 0).toLocaleString("en-IN")}/t
                      </p>
                    </div>
                    <RiskBadge level={riskLevel} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Info */}
          <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-2xl px-5 py-4">
            <Info size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
            <p className="text-[13px] text-blue-700 leading-relaxed">
              Risk levels are computed from the 6-factor scoring algorithm. Weather risk reflects alignment with current climate conditions, 
              while market risk reflects profitability potential based on current market prices and expected yields.
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export default RiskPage;
