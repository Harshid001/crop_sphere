import { User, MapPin, IndianRupee, Users, Landmark, Crown, Shield, Award } from "lucide-react";

function ProfilePage({ formState }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display font-bold text-xl text-gray-900">Farmer Profile</h2>
        <p className="text-sm text-gray-400">Your account overview and farm details</p>
      </div>

      {/* Profile Card */}
      <div className="bg-gradient-to-br from-brand-600 via-brand-600 to-brand-700 rounded-2xl p-6 text-white shadow-xl shadow-brand-600/15 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-brand-500/20 blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="relative flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/15 border-2 border-white/30 flex items-center justify-center">
            <User size={28} />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl">Indian Farmer</h3>
            <div className="flex items-center gap-2 mt-1">
              <Crown size={14} className="text-yellow-300" />
              <span className="text-sm text-brand-200">Premium Account</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-gray-200/70 p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
              <Landmark size={16} />
            </div>
            <span className="text-[12px] font-medium text-gray-400 uppercase tracking-wider">Land Area</span>
          </div>
          <p className="font-display font-bold text-2xl text-gray-900">{formState.landArea} <span className="text-sm text-gray-400">acres</span></p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200/70 p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <IndianRupee size={16} />
            </div>
            <span className="text-[12px] font-medium text-gray-400 uppercase tracking-wider">Budget</span>
          </div>
          <p className="font-display font-bold text-2xl text-gray-900">₹{Number(formState.budget).toLocaleString("en-IN")}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200/70 p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center text-violet-600">
              <Users size={16} />
            </div>
            <span className="text-[12px] font-medium text-gray-400 uppercase tracking-wider">Labour</span>
          </div>
          <p className="font-display font-bold text-2xl text-gray-900 capitalize">{formState.labour}</p>
        </div>
      </div>

      {/* Location Card */}
      <div className="bg-white rounded-2xl border border-gray-200/70 p-5 shadow-sm">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600">
            <MapPin size={16} />
          </div>
          <h3 className="font-display font-semibold text-sm text-gray-900">Farm Location</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-[12px] text-gray-400 mb-1">State</p>
            <p className="text-sm font-medium text-gray-800">{formState.state || "Not set"}</p>
          </div>
          <div>
            <p className="text-[12px] text-gray-400 mb-1">District</p>
            <p className="text-sm font-medium text-gray-800">{formState.district || "Not set"}</p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white rounded-2xl border border-gray-200/70 p-5 shadow-sm">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
            <Award size={16} />
          </div>
          <h3 className="font-display font-semibold text-sm text-gray-900">Premium Features</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: <Shield size={14} />, label: "Advanced Risk Analysis", desc: "Weather + market risk scoring" },
            { icon: <Award size={14} />, label: "25 Crop Database", desc: "Comprehensive crop data" },
            { icon: <MapPin size={14} />, label: "Regional Mapping", desc: "18 states, 100+ districts" },
            { icon: <Crown size={14} />, label: "Priority Support", desc: "24/7 assistance" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <div className="text-brand-500">{item.icon}</div>
              <div>
                <p className="text-[13px] font-medium text-gray-800">{item.label}</p>
                <p className="text-[11px] text-gray-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
