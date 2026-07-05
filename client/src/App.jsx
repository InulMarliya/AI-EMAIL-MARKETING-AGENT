import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import GenerateEmail from './pages/GenerateEmail';
import History from './pages/History';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Main app routes (no auth required — app works without login) */}
          <Route path="/generate" element={<GenerateEmail />} />
          <Route path="/history" element={<History />} />

          {/* Protected dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <footer className="py-6 border-t border-slate-900 bg-slate-950 text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} AI Email Marketing Agent. Built with Gemini AI &amp; MySQL.</p>
      </footer>
    </div>
  );
}

export default App;
