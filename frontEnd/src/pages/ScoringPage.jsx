import { Zap, CloudSun, IndianRupee, Users, Droplets, RefreshCw, TrendingUp, BarChart3 } from "lucide-react";

const scoringFactors = [
  {
    icon: <CloudSun size={20} />,
    label: "Weather Fit",
    weight: "30%",
    color: "bg-emerald-50 text-emerald-600",
    desc: "Compares real-time temperature, rainfall, and humidity against the ideal growing conditions for each crop. Data sourced from Open-Meteo API.",
  },
  {
    icon: <IndianRupee size={20} />,
    label: "Budget Match",
    weight: "20%",
    color: "bg-amber-50 text-amber-600",
    desc: "Checks if your total budget can cover the crop's cost per acre across your full land area. Higher score means the crop fits well within your budget.",
  },
  {
    icon: <Users size={20} />,
    label: "Labour Match",
    weight: "15%",
    color: "bg-violet-50 text-violet-600",
    desc: "Matches the crop's labour requirement (low/medium/high) with your reported labour availability. Perfect match scores 100%.",
  },
  {
    icon: <Droplets size={20} />,
    label: "Water Match",
    weight: "15%",
    color: "bg-blue-50 text-blue-600",
    desc: "Evaluates whether the crop's water needs align with available rainfall and irrigation. Low-water crops score higher in dry regions.",
  },
  {
    icon: <RefreshCw size={20} />,
    label: "Crop Rotation",
    weight: "10%",
    color: "bg-pink-50 text-pink-600",
    desc: "Penalizes repeating the same crop and rewards beneficial rotation sequences (e.g., legumes after cereals for nitrogen fixing).",
  },
  {
    icon: <TrendingUp size={20} />,
    label: "Profitability",
    weight: "10%",
    color: "bg-purple-50 text-purple-600",
    desc: "Estimates revenue per acre using current market price and expected yield, then compares it against cost to compute a profit margin score.",
  },
];

function ScoringPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display font-bold text-xl text-gray-900">Smart Scoring Algorithm</h2>
        <p className="text-sm text-gray-400">How AgriMind AI evaluates and ranks crops for your farm</p>
      </div>

      {/* Overview */}
      <div className="bg-gradient-to-br from-brand-600 via-brand-600 to-brand-700 rounded-2xl p-6 text-white shadow-xl shadow-brand-600/15 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-brand-500/20 blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <Zap size={18} />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-200">6-Factor Algorithm</span>
          </div>
          <h3 className="font-display font-bold text-lg mb-2">Multi-Dimensional Crop Scoring</h3>
          <p className="text-brand-100/80 text-sm leading-relaxed max-w-2xl">
            Each crop is scored from 0–100 using a weighted combination of 6 real-world factors. 
            The algorithm processes live weather data, your farm inputs, and a database of 25 crops 
            to recommend the top 3 best-fit options.
          </p>
        </div>
      </div>

      {/* Formula */}
      <div className="bg-white rounded-2xl border border-gray-200/70 p-5 shadow-sm">
        <div className="flex items-center gap-2.5 mb-3">
          <BarChart3 size={16} className="text-brand-500" />
          <h3 className="font-display font-semibold text-sm text-gray-900">Scoring Formula</h3>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 font-mono text-sm text-gray-700">
          <code>
            Score = (Weather × 0.30) + (Budget × 0.20) + (Labour × 0.15) + (Water × 0.15) + (Rotation × 0.10) + (Profit × 0.10)
          </code>
        </div>
      </div>

      {/* Factor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {scoringFactors.map((factor) => (
          <div
            key={factor.label}
            className="bg-white rounded-2xl border border-gray-200/70 p-5 shadow-sm hover:shadow-md hover:border-brand-200 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${factor.color}`}>
                {factor.icon}
              </div>
              <div>
                <h4 className="font-display font-semibold text-sm text-gray-900">{factor.label}</h4>
                <span className="text-[11px] font-medium text-brand-500">Weight: {factor.weight}</span>
              </div>
            </div>
            <p className="text-[13px] text-gray-500 leading-relaxed">{factor.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ScoringPage;
