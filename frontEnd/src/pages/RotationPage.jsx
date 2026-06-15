import { RefreshCw, AlertTriangle, CheckCircle, ArrowRight } from "lucide-react";

const rotationRules = [
  {
    title: "Cereal → Legume",
    crops: ["Rice → Green Gram", "Wheat → Chickpea", "Maize → Soybean"],
    benefit: "Legumes fix atmospheric nitrogen, restoring soil fertility after nitrogen-depleting cereals.",
    status: "recommended",
  },
  {
    title: "Legume → Cereal",
    crops: ["Chickpea → Wheat", "Green Gram → Rice", "Soybean → Maize"],
    benefit: "Cereals benefit from residual nitrogen left by the previous legume crop.",
    status: "recommended",
  },
  {
    title: "Deep Root → Shallow Root",
    crops: ["Cotton → Groundnut", "Sugarcane → Green Gram", "Pigeon Pea → Wheat"],
    benefit: "Alternating root depths improves soil structure and nutrient distribution across layers.",
    status: "recommended",
  },
  {
    title: "Same Crop Repeat",
    crops: ["Rice → Rice", "Wheat → Wheat", "Cotton → Cotton"],
    benefit: "Increases pest/disease pressure and depletes specific nutrients. Avoid when possible.",
    status: "warning",
  },
  {
    title: "High Water → Low Water",
    crops: ["Rice → Mustard", "Sugarcane → Barley", "Banana → Sesame"],
    benefit: "Allows soil to recover moisture balance and reduces waterlogging issues.",
    status: "recommended",
  },
];

const compatibilityGroups = [
  {
    group: "Nitrogen Fixers (rotate AFTER cereals)",
    crops: ["Chickpea", "Green Gram", "Black Gram", "Soybean", "Pigeon Pea", "Lentil", "Groundnut"],
  },
  {
    group: "Heavy Feeders (rotate AFTER legumes)",
    crops: ["Rice", "Wheat", "Maize", "Sugarcane", "Cotton", "Banana"],
  },
  {
    group: "Soil Rest Crops (low-input recovery)",
    crops: ["Bajra", "Jowar", "Sesame", "Sunflower", "Barley"],
  },
];

function RotationPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display font-bold text-xl text-gray-900">Crop Rotation</h2>
        <p className="text-sm text-gray-400">Rules, sequences, and compatibility for sustainable farming</p>
      </div>

      {/* Rotation Rules */}
      <div className="space-y-4">
        {rotationRules.map((rule) => (
          <div
            key={rule.title}
            className={`bg-white rounded-2xl border p-5 shadow-sm hover:shadow-md transition-all duration-300 ${
              rule.status === "warning"
                ? "border-amber-200 hover:border-amber-300"
                : "border-gray-200/70 hover:border-brand-200"
            }`}
          >
            <div className="flex items-center gap-2.5 mb-3">
              {rule.status === "warning" ? (
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500">
                  <AlertTriangle size={16} />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600">
                  <RefreshCw size={16} />
                </div>
              )}
              <h3 className="font-display font-semibold text-sm text-gray-900">{rule.title}</h3>
              {rule.status === "recommended" && (
                <span className="ml-auto text-[10px] font-medium px-2.5 py-1 rounded-full bg-green-50 text-green-600 border border-green-200">
                  <CheckCircle size={10} className="inline -mt-0.5 mr-0.5" /> Recommended
                </span>
              )}
              {rule.status === "warning" && (
                <span className="ml-auto text-[10px] font-medium px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 border border-amber-200">
                  <AlertTriangle size={10} className="inline -mt-0.5 mr-0.5" /> Avoid
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {rule.crops.map((pair) => (
                <span key={pair} className="inline-flex items-center gap-1 text-[12px] text-gray-600 bg-surface-100 px-3 py-1.5 rounded-full border border-gray-100">
                  <ArrowRight size={10} className="text-brand-400" /> {pair}
                </span>
              ))}
            </div>

            <p className="text-[13px] text-gray-500 leading-relaxed">{rule.benefit}</p>
          </div>
        ))}
      </div>

      {/* Compatibility Groups */}
      <div>
        <h3 className="font-display font-semibold text-sm text-gray-900 mb-3">Crop Compatibility Groups</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {compatibilityGroups.map((g) => (
            <div key={g.group} className="bg-white rounded-2xl border border-gray-200/70 p-5 shadow-sm">
              <h4 className="text-[13px] font-semibold text-gray-800 mb-3">{g.group}</h4>
              <div className="flex flex-wrap gap-1.5">
                {g.crops.map((crop) => (
                  <span key={crop} className="text-[11px] text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full border border-brand-100">
                    {crop}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RotationPage;
