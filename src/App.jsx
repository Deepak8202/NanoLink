import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { SinglePage } from './pages/SinglePage.jsx';
import { AdminDashboard } from './pages/AdminDashboard.jsx';
import { RedirectPage } from './pages/RedirectPage.jsx';
import { AdminLayout } from './components/AdminLayout.jsx';
import { AuthModal } from './components/AuthModal.jsx';
import { LogoutModal } from './components/LogoutModal.jsx';
import { Toast } from './components/Toast.jsx';
import './App.css';

function AppRoutes() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [urls, setUrls] = useState([]);
  const [user, setUser] = useState(null);
  const [authModalMode, setAuthModalMode] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const handleToast = (msg) => {
    setToastMessage(msg);
  };

  // TODO: Connect to backend auth endpoints (e.g. POST /api/auth/login)
  const handleLogin = async () => {
    return { success: false, message: 'Connect backend login API in App.jsx.' };
  };

  // TODO: Connect to backend auth endpoints (e.g. POST /api/auth/register)
  const handleSignup = async () => {
    return { success: false, message: 'Connect backend signup API in App.jsx.' };
  };

  // TODO: Connect to backend Google OAuth flow
  const handleGoogleLogin = async () => {
    return { success: false, message: 'Connect backend Google login in App.jsx.' };
  };

  // TODO: Connect to backend logout endpoint
  const handleConfirmLogout = async () => {
    setUser(null);
    setUrls([]);
    setUsers([]);
    setShowLogoutModal(false);
    navigate('/');
    handleToast('Logged out successfully.');
  };

  const handleUrlCreated = (newUrl) => {
    setUrls((prev) => [newUrl, ...prev]);
  };

  // TODO: Connect to backend URL deletion endpoint
  const handleDeleteUrl = async (urlId) => {
    setUrls((prev) => prev.filter((item) => (item._id || item.id) !== urlId));
  };

  // TODO: Connect to backend admin URL status endpoint
  const handleToggleUrlStatus = async (urlId) => {
    setUrls((prev) =>
      prev.map((item) =>
        (item._id || item.id) === urlId
          ? { ...item, status: item.status === 'active' ? 'blocked' : 'active' }
          : item,
      ),
    );
  };

  const handleVisitShortCode = () => {};

  // TODO: Connect to backend admin user status endpoint
  const handleToggleUserStatus = async (userId) => {
    setUsers((prev) =>
      prev.map((u) =>
        (u._id || u.id) === userId
          ? { ...u, status: u.status === 'active' ? 'blocked' : 'active' }
          : u,
      ),
    );
  };

  // TODO: Connect to backend admin user role endpoint
  const handleToggleUserRole = async (userId) => {
    setUsers((prev) =>
      prev.map((u) =>
        (u._id || u.id) === userId
          ? { ...u, role: u.role === 'admin' ? 'user' : 'admin' }
          : u,
      ),
    );
  };

  // TODO: Connect to backend admin delete user endpoint
  const handleDeleteUser = async (userId) => {
    setUsers((prev) => prev.filter((u) => (u._id || u.id) !== userId));
  };

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            user?.role === 'admin' ? (
              <Navigate to="/admin/shortener" replace />
            ) : (
              <SinglePage
                user={user}
                urls={urls}
                onOpenAuth={(mode) => setAuthModalMode(mode)}
                onLogoutClick={() => setShowLogoutModal(true)}
                onUrlCreated={handleUrlCreated}
                onDeleteUrl={handleDeleteUrl}
                onVisitShortCode={handleVisitShortCode}
                onToast={handleToast}
              />
            )
          }
        />

        <Route
          path="/admin"
          element={
            user?.role === 'admin' ? (
              <AdminLayout
                user={user}
                onLogoutClick={() => setShowLogoutModal(true)}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        >
          <Route index element={<Navigate to="shortener" replace />} />
          <Route
            path="shortener"
            element={
              <SinglePage
                embedded
                user={user}
                urls={urls}
                onOpenAuth={(mode) => setAuthModalMode(mode)}
                onLogoutClick={() => setShowLogoutModal(true)}
                onUrlCreated={handleUrlCreated}
                onDeleteUrl={handleDeleteUrl}
                onVisitShortCode={handleVisitShortCode}
                onToast={handleToast}
              />
            }
          />
          <Route
            path="dashboard"
            element={
              <AdminDashboard
                currentUser={user}
                users={users}
                urls={urls}
                onToggleUserStatus={handleToggleUserStatus}
                onToggleUserRole={handleToggleUserRole}
                onDeleteUser={handleDeleteUser}
                onToggleUrlStatus={handleToggleUrlStatus}
                onDeleteUrl={handleDeleteUrl}
                onVisitShortCode={handleVisitShortCode}
                onToast={handleToast}
              />
            }
          />
        </Route>

        <Route
          path="/r/:shortCode"
          element={
            <RedirectPage urls={urls} onVisitShortCode={handleVisitShortCode} />
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      <AuthModal
        isOpen={Boolean(authModalMode)}
        initialMode={authModalMode || 'login'}
        onClose={() => setAuthModalMode(null)}
        setUser={setUser}
        onLogin={handleLogin}
        onGoogleLogin={handleGoogleLogin}
      />

      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleConfirmLogout}
      />
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
