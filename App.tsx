import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { LoginScreen } from './screens/LoginScreen';
import { ProfileSetupScreen } from './screens/ProfileSetupScreen';
import { AnalysisUploadScreen } from './screens/AnalysisUploadScreen';
import { ResultsDashboardScreen } from './screens/ResultsDashboardScreen';
import { WeeklyPlanScreen } from './screens/WeeklyPlanScreen';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/setup" element={<ProfileSetupScreen />} />
        <Route path="/upload" element={<AnalysisUploadScreen />} />
        <Route path="/results" element={<ResultsDashboardScreen />} />
        <Route path="/plan" element={<WeeklyPlanScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;