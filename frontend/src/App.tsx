import { lazy, Suspense } from 'react';
import { Loader2 } from 'lucide-react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { Toaster } from './components/ui';
import { UntungKuProvider } from './context/UntungKuContext';
import { AuthProfilePage } from './pages/AuthProfilePage';
import { DailyCashFlowPage } from './pages/DailyCashFlowPage';
import { DayClosingPage } from './pages/DayClosingPage';
import { OcrPipelinePage } from './pages/OcrPipelinePage';
import { UploadReceiptsPage } from './pages/UploadReceiptsPage';

const AnalyticsReportPage = lazy(() =>
  import('./pages/AnalyticsReportPage').then((module) => ({
    default: module.AnalyticsReportPage,
  })),
);

const AdminTelemetryPage = lazy(() =>
  import('./pages/AdminTelemetryPage').then((module) => ({
    default: module.AdminTelemetryPage,
  })),
);

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
    </div>
  );
}

function App() {
  return (
    <UntungKuProvider>
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Navigate to="/preview/1" replace />} />
            <Route path="/preview/1" element={<AuthProfilePage />} />
            <Route path="/preview/2" element={<DailyCashFlowPage />} />
            <Route path="/preview/3" element={<OcrPipelinePage />} />
            <Route path="/preview/4" element={<DayClosingPage />} />
            <Route path="/preview/5" element={<AnalyticsReportPage />} />
            <Route path="/preview/6" element={<AdminTelemetryPage />} />
            <Route path="/preview/upload" element={<UploadReceiptsPage />} />
            <Route path="*" element={<Navigate to="/preview/1" replace />} />
          </Routes>
        </Suspense>
        <Toaster />
      </BrowserRouter>
    </UntungKuProvider>
  );
}

export default App;
