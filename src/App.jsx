import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import LoginSelection from './pages/LoginSelection';
import SignupSelection from './pages/SignupSelection';
import LoginForm from './pages/LoginForm';
import SignupForm from './pages/SignupForm';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import Feedback from './pages/Feedback';
import Toast from './components/Toast';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <Header />
            <main className="pt-20">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login-selection" element={<LoginSelection />} />
                <Route path="/signup-selection" element={<SignupSelection />} />
                <Route path="/login/:role?" element={<LoginForm />} />
                <Route path="/signup/:role?" element={<SignupForm />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/feedback" element={<Feedback />} />
              </Routes>
            </main>
            <Footer />
            <Toast />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;