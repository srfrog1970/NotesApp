import { Routes, Route, Navigate } from 'react-router-dom';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route
          path="/login"
          element={
            <div className="flex min-h-screen items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900">
                  Notesnook Clone
                </h1>
                <p className="mt-4 text-gray-600">
                  Privacy-focused note-taking application
                </p>
                <p className="mt-2 text-sm text-gray-500">
                  Setup complete! Ready for Phase 1 implementation.
                </p>
              </div>
            </div>
          }
        />
        <Route
          path="*"
          element={
            <div className="flex min-h-screen items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900">404</h1>
                <p className="mt-4 text-gray-600">Page not found</p>
              </div>
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
