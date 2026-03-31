/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import Landing from './pages/Landing';
import SetupLocation from './pages/SetupLocation';
import SetupHousehold from './pages/SetupHousehold';
import SetupContacts from './pages/SetupContacts';
import SetupNotifications from './pages/SetupNotifications';
import Home from './pages/Home';
import Map from './pages/Map';
import Alerts from './pages/Alerts';
import Report from './pages/Report';
import Checklist from './pages/Checklist';
import Resources from './pages/Resources';
import Feed from './pages/Feed';
import CallScreen from './pages/CallScreen';
import GuideScreen from './pages/GuideScreen';
import ProfileScreen from './pages/ProfileScreen';
import SettingsScreen from './pages/SettingsScreen';
import NotificationPreferences from './pages/NotificationPreferences';
import PrivacyPolicy from './pages/PrivacyPolicy';
import HelpCenter from './pages/HelpCenter';

export default function App() {
  useTheme(); // Initialize theme globally

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/setup/location" element={<SetupLocation />} />
        <Route path="/setup/household" element={<SetupHousehold />} />
        <Route path="/setup/contacts" element={<SetupContacts />} />
        <Route path="/setup/notifications" element={<SetupNotifications />} />
        <Route path="/home" element={<Home />} />
        <Route path="/map" element={<Map />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/report" element={<Report />} />
        <Route path="/checklist" element={<Checklist />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/call" element={<CallScreen />} />
        <Route path="/guide" element={<GuideScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        <Route path="/settings/notifications" element={<NotificationPreferences />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/help" element={<HelpCenter />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
