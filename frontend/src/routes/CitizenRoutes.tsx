import { Routes, Route } from 'react-router-dom';
import DashboardPage from '../pages/citizen/DashboardPage';
import ProfilePage from '../pages/citizen/ProfilePage';
import SchemeSearchPage from '../pages/citizen/SchemeSearchPage';
import SchemeDetailPage from '../pages/citizen/SchemeDetailPage';
import EligibilityResultPage from '../pages/citizen/EligibilityResultPage';
import MyBenefitsPage from '../pages/citizen/MyBenefitsPage';
import DocumentsPage from '../pages/citizen/DocumentsPage';
import DeadlinesPage from '../pages/citizen/DeadlinesPage';
import RenewalsPage from '../pages/citizen/RenewalsPage';
import NotificationsPage from '../pages/citizen/NotificationsPage';
import VoiceAssistantPage from '../pages/citizen/VoiceAssistantPage';
import HelpSupportPage from '../pages/citizen/HelpSupportPage';

export default function CitizenRoutes() {
  return (
    <Routes>
      <Route path="dashboard" element={<DashboardPage />} />
      <Route path="profile" element={<ProfilePage />} />
      <Route path="schemes" element={<SchemeSearchPage />} />
      <Route path="schemes/:id" element={<SchemeDetailPage />} />
      <Route path="schemes/:id/eligibility" element={<EligibilityResultPage />} />
      <Route path="benefits" element={<MyBenefitsPage />} />
      <Route path="documents" element={<DocumentsPage />} />
      <Route path="deadlines" element={<DeadlinesPage />} />
      <Route path="renewals" element={<RenewalsPage />} />
      <Route path="notifications" element={<NotificationsPage />} />
      <Route path="voice-assistant" element={<VoiceAssistantPage />} />
      <Route path="help" element={<HelpSupportPage />} />
    </Routes>
  );
}