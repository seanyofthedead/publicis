import { Navigate, Route, Routes } from "react-router-dom";

import { AppLayout } from "../components/layout/AppLayout";
import { AssistantPage } from "../pages/Assistant";
import { CampaignDetailPage, CampaignListPage } from "../pages/Campaigns";
import { DashboardPage } from "../pages/Dashboard";
import { InsightsPage } from "../pages/Insights";
import { LoginPage } from "../pages/Login";
import { ReportsPage } from "../pages/Reports";
import { SettingsPage } from "../pages/Settings";
import { ProtectedRoute } from "./ProtectedRoute";

const AUTH_TOKEN_KEY = "media_copilot_auth_token";

export function AppRoutes() {
  const isAuthenticated = Boolean(localStorage.getItem(AUTH_TOKEN_KEY));

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<DashboardPage />} />
        <Route path="/campaigns" element={<CampaignListPage />} />
        <Route path="/campaigns/:id" element={<CampaignDetailPage />} />
        <Route path="/assistant" element={<AssistantPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
