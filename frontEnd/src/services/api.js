import axios from "axios";
import { regionOptions } from "../data/options";

const API_BASE_URL = "/api/recommend-crop";

// ─── Mock data for when backend is unavailable ───
const mockRecommendation = {
  farmer_profile: {
    state: "Andhra Pradesh",
    district: "West Godavari",
    land_area: 5,
    budget: 50000,
    labour: "medium",
  },
  weather_data: {
    temperature: 28.5,
    precipitation: 12.3,
    humidity: 72,
    location: { state: "Andhra Pradesh", district: "West Godavari" },
  },
  top_crops: [
    {
      crop: "Rice (Paddy)",
      suitability_score: 87,
      estimated_cost: "₹32,000/acre",
      expected_yield: "2.2 tonnes/acre",
      risk_level: "Low",
      crop_info: {
        season: "Kharif",
        growing_days: 120,
        ideal_temp: "22-32°C",
        rainfall_range: "1000-2000mm",
        water_requirement: "high",
        labour_need: "high",
        market_price: 22000,
        cost_per_acre: 32000,
        yield_per_acre: 2.2,
      },
      details: {
        weather_score: 90,
        budget_score: 80,
        labour_score: 85,
        water_score: 88,
        rotation_score: 75,
        profitability_score: 82,
      },
    },
    {
      crop: "Maize",
      suitability_score: 78,
      estimated_cost: "₹18,000/acre",
      expected_yield: "3.0 tonnes/acre",
      risk_level: "Medium",
      crop_info: {
        season: "Kharif/Rabi",
        growing_days: 100,
        ideal_temp: "20-30°C",
        rainfall_range: "600-1200mm",
        water_requirement: "medium",
        labour_need: "medium",
        market_price: 19000,
        cost_per_acre: 18000,
        yield_per_acre: 3.0,
      },
      details: {
        weather_score: 82,
        budget_score: 85,
        labour_score: 78,
        water_score: 72,
        rotation_score: 80,
        profitability_score: 76,
      },
    },
    {
      crop: "Green Gram",
      suitability_score: 72,
      estimated_cost: "₹12,000/acre",
      expected_yield: "0.8 tonnes/acre",
      risk_level: "Low",
      crop_info: {
        season: "Kharif",
        growing_days: 65,
        ideal_temp: "25-35°C",
        rainfall_range: "400-700mm",
        water_requirement: "low",
        labour_need: "low",
        market_price: 72000,
        cost_per_acre: 12000,
        yield_per_acre: 0.8,
      },
      details: {
        weather_score: 70,
        budget_score: 90,
        labour_score: 92,
        water_score: 68,
        rotation_score: 85,
        profitability_score: 65,
      },
    },
  ],
};

export async function getRegions() {
  try {
    const response = await axios.get(`${API_BASE_URL}/regions`);
    return response.data;
  } catch {
    console.warn("Backend unavailable — using local region data");
    return regionOptions;
  }
}

export async function submitFarmInput(formState) {
  try {
    const response = await axios.post(`${API_BASE_URL}/farm-input`, formState);
    return { data: response.data, error: null };
  } catch (error) {
    const isDev = import.meta.env.DEV;
    if (isDev) {
      console.warn("Backend unavailable — returning mock recommendations");
      const mock = JSON.parse(JSON.stringify(mockRecommendation));
      mock.farmer_profile = {
        state: formState.state,
        district: formState.district,
        land_area: formState.landArea,
        budget: formState.budget,
        labour: formState.labour,
      };
      mock.weather_data.location = {
        state: formState.state,
        district: formState.district,
      };
      return { data: mock, error: null };
    }
    return {
      data: null,
      error:
        error.response?.data?.error ||
        "Unable to reach the recommendation API. Ensure the backend is running on port 5000.",
    };
  }
}

export async function getWeather(state, district) {
  try {
    const response = await axios.get(`${API_BASE_URL}/weather`, {
      params: { state, district },
    });
    return { data: response.data, error: null };
  } catch {
    return {
      data: {
        temperature: 28.5,
        precipitation: 12.3,
        humidity: 72,
        location: { state: state || "N/A", district: district || "N/A" },
      },
      error: "Weather API unavailable — showing sample data",
    };
  }
}

export async function getCropDatabase() {
  const { cropDatabase } = await import("../data/cropDatabase");
  return cropDatabase;
}
