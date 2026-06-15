import { useState } from "react";
import { Search, Droplets, Thermometer, IndianRupee, Timer, Sprout, Tag } from "lucide-react";
import { cropDatabase } from "../data/cropDatabase";

function CropsPage() {
  const [search, setSearch] = useState("");
  const [filterSeason, setFilterSeason] = useState("");
  const [filterWater, setFilterWater] = useState("");

  const filtered = cropDatabase.filter((crop) => {
    const matchesSearch = crop.name.toLowerCase().includes(search.toLowerCase());
    const matchesSeason = !filterSeason || crop.season.toLowerCase().includes(filterSeason.toLowerCase());
    const matchesWater = !filterWater || crop.water_requirement === filterWater;
    return matchesSearch && matchesSeason && matchesWater;
  });

  const seasons = [...new Set(cropDatabase.flatMap(c => c.season.split("/")))];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display font-bold text-xl text-gray-900">25 Crops Database</h2>
        <p className="text-sm text-gray-400">Search and explore our comprehensive crop knowledge base</p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search crops..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 
              focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
          />
        </div>
        <select
          value={filterSeason}
          onChange={(e) => setFilterSeason(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        >
          <option value="">All Seasons</option>
          {seasons.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={filterWater}
          onChange={(e) => setFilterWater(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        >
          <option value="">All Water Levels</option>
          <option value="low">Low Water</option>
          <option value="medium">Medium Water</option>
          <option value="high">High Water</option>
        </select>
      </div>

      {/* Results count */}
      <p className="text-[12px] text-gray-400">{filtered.length} crop{filtered.length !== 1 ? "s" : ""} found</p>

      {/* Crop Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((crop) => (
          <div
            key={crop.name}
            className="bg-white rounded-2xl border border-gray-200/70 p-5 shadow-sm hover:shadow-md hover:border-brand-200 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-semibold text-[15px] text-gray-900">{crop.name}</h3>
              <span className="text-[11px] bg-brand-50 text-brand-600 font-medium px-2.5 py-1 rounded-full">
                {crop.season}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-surface-100 rounded-lg p-2.5 border border-gray-100">
                <div className="flex items-center gap-1 mb-0.5">
                  <IndianRupee size={11} className="text-emerald-500" />
                  <span className="text-[10px] text-gray-400 uppercase">Cost/acre</span>
                </div>
                <p className="text-[13px] font-semibold text-gray-800">₹{crop.cost_per_acre.toLocaleString("en-IN")}</p>
              </div>
              <div className="bg-surface-100 rounded-lg p-2.5 border border-gray-100">
                <div className="flex items-center gap-1 mb-0.5">
                  <Sprout size={11} className="text-brand-500" />
                  <span className="text-[10px] text-gray-400 uppercase">Yield/acre</span>
                </div>
                <p className="text-[13px] font-semibold text-gray-800">{crop.yield_per_acre} t</p>
              </div>
              <div className="bg-surface-100 rounded-lg p-2.5 border border-gray-100">
                <div className="flex items-center gap-1 mb-0.5">
                  <Droplets size={11} className="text-blue-500" />
                  <span className="text-[10px] text-gray-400 uppercase">Water</span>
                </div>
                <p className="text-[13px] font-semibold text-gray-800 capitalize">{crop.water_requirement}</p>
              </div>
              <div className="bg-surface-100 rounded-lg p-2.5 border border-gray-100">
                <div className="flex items-center gap-1 mb-0.5">
                  <Timer size={11} className="text-amber-500" />
                  <span className="text-[10px] text-gray-400 uppercase">Days</span>
                </div>
                <p className="text-[13px] font-semibold text-gray-800">{crop.growing_days}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-2">
              <span className="inline-flex items-center gap-1 text-[10px] text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full">
                <Thermometer size={9} /> {crop.ideal_temp}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full">
                ₹{crop.market_price.toLocaleString("en-IN")}/t
              </span>
            </div>

            <div className="flex flex-wrap gap-1">
              {crop.tags.map(tag => (
                <span key={tag} className="inline-flex items-center gap-1 text-[10px] text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">
                  <Tag size={8} /> {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-10">
          <Search size={32} className="text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-400">No crops match your search criteria</p>
        </div>
      )}
    </div>
  );
}

export default CropsPage;
