import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { ROUTES } from '@/lib/constants';
import { AdminPage } from '@/pages/AdminPage';
import { AgriculturalPredictionPage } from '@/pages/AgriculturalPredictionPage';
import { AnalyticsLabPage } from '@/pages/AnalyticsLabPage';
import { FraudDetectionPage } from '@/pages/FraudDetectionPage';
import { Home } from '@/pages/Home';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { RetailAnalysisPage } from '@/pages/RetailAnalysisPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path={ROUTES.home} element={<Home />} />
            <Route path={ROUTES.projects} element={<ProjectsPage />} />
            <Route path={ROUTES.analyticsLab} element={<AnalyticsLabPage />} />
            <Route path={ROUTES.admin} element={<AdminPage />} />
            <Route
              path={ROUTES.fraudDetection}
              element={<FraudDetectionPage />}
            />
            <Route
              path={ROUTES.agriculturalPrediction}
              element={<AgriculturalPredictionPage />}
            />
            <Route
              path={ROUTES.retailAnalysis}
              element={<RetailAnalysisPage />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
