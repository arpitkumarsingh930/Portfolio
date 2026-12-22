import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { PortfolioUIProvider } from '@/components/xp/PortfolioUIProvider';
import { IntroPage } from '@/pages/IntroPage';
import { RoomPage } from '@/pages/RoomPage';
import { WorkPage } from '@/pages/WorkPage';
import { ResumePreview } from '@/pages/ResumePreview';
import { RESUME_PREVIEW_PATH } from '@/constants';

/** Shared shell for the portfolio pages: dark theme scope plus the case-study and contact dialogs. */
function Experience() {
  return (
    <div className="xp">
      <PortfolioUIProvider>
        <Outlet />
      </PortfolioUIProvider>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route element={<Experience />}>
            <Route path="/" element={<IntroPage />} />
            <Route path="/room" element={<RoomPage />} />
            <Route path="/work" element={<WorkPage />} />
          </Route>
          <Route path={RESUME_PREVIEW_PATH} element={<ResumePreview />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
