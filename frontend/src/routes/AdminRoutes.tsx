import { Navigate, Route, Routes } from 'react-router-dom';

import AdminDashboardPage from '../pages/admin/AdminDashboardPage';

import SchemeListPage from '../pages/admin/schemes/SchemeListPage';
import SchemeCreatePage from '../pages/admin/schemes/SchemeCreatePage';
import SchemeEditPage from '../pages/admin/schemes/SchemeEditPage';
import EligibilityRuleBuilderPage from '../pages/admin/schemes/EligibilityRuleBuilderPage';

import DocumentRequirementsPage from '../pages/admin/documents/DocumentRequirementsPage';

import DeadlineManagerPage from '../pages/admin/deadlines/DeadlineManagerPage';

import RenewalRuleManagerPage from '../pages/admin/renewals/RenewalRuleManagerPage';

import UserManagementPage from '../pages/admin/users/UserManagementPage';

import LanguageContentPage from '../pages/admin/content/LanguageContentPage';

import NotificationBroadcastPage from '../pages/admin/notifications/NotificationBroadcastPage';

import AnalyticsPage from '../pages/admin/analytics/AnalyticsPage';

import AuditLogPage from '../pages/admin/audit-logs/AuditLogPage';

export default function AdminRoutes() {
  return (
    <Routes>
      {/* Admin Dashboard */}
      <Route index element={<AdminDashboardPage />} />

      <Route path="dashboard" element={<AdminDashboardPage />} />

      {/* Schemes */}
      <Route path="schemes" element={<SchemeListPage />} />

      <Route path="schemes/new" element={<SchemeCreatePage />} />

      <Route
        path="schemes/:id/edit"
        element={<SchemeEditPage />}
      />

      <Route
        path="schemes/:id/rules"
        element={<EligibilityRuleBuilderPage />}
      />

      {/* Documents */}
      <Route
        path="documents"
        element={<DocumentRequirementsPage />}
      />

      {/* Deadlines */}
      <Route
        path="deadlines"
        element={<DeadlineManagerPage />}
      />

      {/* Renewals */}
      <Route
        path="renewals"
        element={<RenewalRuleManagerPage />}
      />

      {/* Users */}
      <Route
        path="users"
        element={<UserManagementPage />}
      />

      {/* Language / Content */}
      <Route
        path="content"
        element={<LanguageContentPage />}
      />

      {/* Notifications */}
      <Route
        path="notifications"
        element={<NotificationBroadcastPage />}
      />

      {/* Analytics */}
      <Route
        path="analytics"
        element={<AnalyticsPage />}
      />

      {/* Audit Logs */}
      <Route
        path="audit-logs"
        element={<AuditLogPage />}
      />

      {/* Unknown admin route → Dashboard */}
      <Route
        path="*"
        element={<Navigate to="/admin" replace />}
      />
    </Routes>
  );
}