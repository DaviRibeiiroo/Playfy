import { Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Home from './pages/Home.jsx';
import Search from './pages/Search.jsx';
import Library from './pages/Library.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { PlayerProvider } from './context/PlayerContext.jsx';
import Layout from './components/Layout.jsx';

export default function App() {
  return (
    <>
      <PlayerProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />
          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<Home />} />
            <Route path="/buscar" element={<Search />} />
            <Route path="/biblioteca" element={<Library />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PlayerProvider>
      <ToastContainer
        theme="dark"
        position="top-right"
        toastStyle={{ backgroundColor: '#1A1A21', color: '#F4F3F8' }}
      />
    </>
  );
}