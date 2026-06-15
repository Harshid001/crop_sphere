import { useState, useEffect } from "react";
import { CloudRain, Thermometer, Droplets, Wind, MapPin, RefreshCw, WifiOff, CheckCircle } from "lucide-react";
import { getWeather } from "../services/api";

function WeatherPage({ formState }) {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState("connecting");

  useEffect(() => {
    fetchWeather();
  }, [formState.state, formState.district]);

  async function fetchWeather() {
    setLoading(true);
    setError("");
    setApiStatus("connecting");
    const { data, error: err } = await getWeather(formState.state, formState.district);
    if (err) {
      setError(err);
      setApiStatus("fallback");
    } else {
      setApiStatus("live");
    }
    setWeather(data);
    setLoading(false);
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-xl text-gray-900">Live Weather</h2>
          <p className="text-sm text-gray-400">Current weather conditions for your farm location</p>
        </div>
        <button
          onClick={fetchWeather}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-[13px] font-medium hover:bg-blue-100 transition-colors"
        >
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {/* API Status Badge */}
      <div className="flex items-center gap-2">
        {apiStatus === "live" && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 text-green-600 text-[12px] font-medium border border-green-200">
            <CheckCircle size={12} /> API Connected — Live Data
          </span>
        )}
        {apiStatus === "fallback" && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 text-amber-600 text-[12px] font-medium border border-amber-200">
            <WifiOff size={12} /> Offline — Showing Sample Data
          </span>
        )}
        {apiStatus === "connecting" && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 text-gray-500 text-[12px] font-medium border border-gray-200">
            <RefreshCw size={12} className="spinner" /> Connecting...
          </span>
        )}
      </div>

      {/* Location */}
      <div className="bg-gradient-to-br from-blue-50/70 via-white to-cyan-50/50 rounded-2xl border border-blue-100/60 p-5 shadow-sm">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
            <MapPin size={16} />
          </div>
          <div>
            <h3 className="font-display font-semibold text-sm text-gray-900">Location</h3>
            <p className="text-[11px] text-gray-400">
              {formState.district || "—"}, {formState.state || "—"}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-8">
            <RefreshCw size={20} className="spinner text-blue-400" />
            <span className="ml-2 text-sm text-blue-500">Loading weather data...</span>
          </div>
        ) : weather ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: <Thermometer size={20} />, value: `${weather.temperature}°C`, label: "Temperature", color: "text-amber-500", bg: "bg-amber-50" },
              { icon: <CloudRain size={20} />, value: `${weather.precipitation} mm`, label: "Rainfall (24h)", color: "text-blue-500", bg: "bg-blue-50" },
              { icon: <Droplets size={20} />, value: `${weather.humidity}%`, label: "Humidity", color: "text-cyan-500", bg: "bg-cyan-50" },
              { icon: <Wind size={20} />, value: `${weather.wind_speed || 12} km/h`, label: "Wind Speed", color: "text-gray-500", bg: "bg-gray-50" },
            ].map((m, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 p-4 text-center hover:shadow-md transition-shadow">
                <div className={`w-10 h-10 rounded-full ${m.bg} flex items-center justify-center ${m.color} mx-auto mb-2.5`}>
                  {m.icon}
                </div>
                <p className="font-display font-bold text-xl text-gray-900">{m.value}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400 text-center py-4">No weather data available</p>
        )}
      </div>

      {/* Error message */}
      {error && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 text-amber-700 text-sm flex items-start gap-3">
          <WifiOff size={16} className="mt-0.5 text-amber-400" />
          <p>{error}</p>
        </div>
      )}
    </div>
  );
}

export default WeatherPage;
