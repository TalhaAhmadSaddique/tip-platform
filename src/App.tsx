import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './modules/dashboard/Dashboard';
import ThreatActors from './modules/threat-actors/ThreatActors';
import IOCs from './modules/iocs/IOCs';
import CVEs from './modules/cves/CVEs';
import DarkWeb from './modules/darkweb/DarkWeb';
import ThreatForecasting from './modules/forecasting/ThreatForecasting';
import AIAssistant from './modules/ai-assistant/AIAssistant';
import Reports from './modules/reports/Reports';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/threat-actors" element={<ThreatActors />} />
          <Route path="/iocs" element={<IOCs />} />
          <Route path="/cves" element={<CVEs />} />
          <Route path="/dark-web" element={<DarkWeb />} />
          <Route path="/forecasting" element={<ThreatForecasting />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
          <Route path="/reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
