import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { PlayerProvider } from './context/PlayerContext.jsx';

export default function App() {
  return (
    <>
    <PlayerProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
      </Routes>
    </PlayerProvider>
    <ToastContainer theme="dark" position="top-right" />
    </>
  );
}