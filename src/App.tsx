import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import AppLayout from "@/components/layout/AppLayout";
import CurrentWeatherPage from "@/pages/CurrentWeatherPage";
import HistoricalPage from "@/pages/HistoricalPage";
import { LocationProvider } from "@/context/LocationContext";

const App = () => {
  return (
    <ErrorBoundary>
      <LocationProvider>
        <BrowserRouter>
          <AppLayout>
            <Routes>
              <Route path="/" element={<CurrentWeatherPage />} />
              <Route path="/historical" element={<HistoricalPage />} />
            </Routes>
          </AppLayout>
        </BrowserRouter>
      </LocationProvider>
    </ErrorBoundary>
  );
};

export default App;
