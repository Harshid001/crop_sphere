import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import ChatInterface from "./components/ChatInterface";
import { regionOptions } from "./data/options";
import { getRegions, submitFarmInput } from "./services/api";

import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";
import WeatherPage from "./pages/WeatherPage";
import ScoringPage from "./pages/ScoringPage";
import CropsPage from "./pages/CropsPage";
import RotationPage from "./pages/RotationPage";
import RiskPage from "./pages/RiskPage";
import HistoryPage from "./pages/HistoryPage";
import AnalysisPage from "./pages/AnalysisPage";
import NotFoundPage from "./pages/NotFoundPage";

const defaultFormState = {
  state: "Andhra Pradesh",
  district: "West Godavari",
  landArea: 5,
  budget: 50000,
  labour: "medium",
  previousCrop: "",
};

function AppContent() {
  const [formState, setFormState] = useState(defaultFormState);
  const [districts, setDistricts] = useState(regionOptions);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [activeFilter, setActiveFilter] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;
    getRegions().then((data) => {
      if (!ignore) setDistricts(data);
    });
    return () => { ignore = true; };
  }, []);

  function updateField(field, value) {
    setFormState((current) => {
      if (field === "state") {
        return { ...current, state: value, district: (districts[value] || [])[0] || "" };
      }
      return { ...current, [field]: value };
    });
  }

  async function handleSubmit() {
    setLoading(true);
    setErrorMessage("");
    setResult(null);
    setActiveFilter(null);

    const { data, error } = await submitFarmInput(formState);

    if (error) {
      setErrorMessage(error);
    } else if (data) {
      setResult(data);
      const session = {
        id: Date.now(),
        timestamp: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
        state: formState.state,
        district: formState.district,
        topCrop: data.top_crops?.[0]?.crop || "N/A",
        score: data.top_crops?.[0]?.suitability_score || 0,
        result: data,
        formState: { ...formState },
      };
      setSessions((prev) => [session, ...prev]);
    }

    setLoading(false);
  }

  function handleSelectSession(session) {
    setResult(session.result);
    setFormState(session.formState);
    setActiveFilter(null);
    setSidebarOpen(false);
    navigate("/analysis");
  }

  return (
    <ChatInterface
      sidebarOpen={sidebarOpen}
      onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      sessions={sessions}
      onSelectSession={handleSelectSession}
    >
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              formState={formState}
              districts={districts}
              onFieldChange={updateField}
              onSubmit={handleSubmit}
              loading={loading}
              errorMessage={errorMessage}
              result={result}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />
          }
        />
        <Route path="/profile" element={<ProfilePage formState={formState} />} />
        <Route path="/weather" element={<WeatherPage formState={formState} />} />
        <Route path="/scoring" element={<ScoringPage />} />
        <Route path="/crops" element={<CropsPage />} />
        <Route path="/rotation" element={<RotationPage />} />
        <Route path="/risk" element={<RiskPage result={result} />} />
        <Route path="/history" element={<HistoryPage sessions={sessions} onSelectSession={handleSelectSession} />} />
        <Route path="/analysis" element={<AnalysisPage result={result} activeFilter={activeFilter} onFilterChange={setActiveFilter} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ChatInterface>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
