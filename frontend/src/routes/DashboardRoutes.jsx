import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Endpoints from '../pages/Endpoints';
import Analytics from '../pages/Analytics';
import Settings from '../pages/Settings';
import { Navigate } from 'react-router-dom';

function DashboardRoutes() {
  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/endpoints" element={<Endpoints />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/settings" element={<Settings />} />
      {/* Redirect to dashboard if no route matches */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default DashboardRoutes;