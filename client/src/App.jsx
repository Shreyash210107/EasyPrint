
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/customer/Home';
import UploadPage from './pages/customer/Upload';
import OrderSummary from './pages/customer/OrderSummary';
import Confirmation from './pages/customer/Confirmation';

import BackendTest from './pages/BackendTest';

import Dashboard from './pages/admin/Dashboard';
import Login from './pages/admin/Login';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Customer Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/order-summary" element={<OrderSummary />} />
        <Route path="/confirmation" element={<Confirmation />} />

        {/* Backend Testing */}
        <Route path="/test-backend" element={<BackendTest />} />

        {/* Admin Routes */}
        <Route path="/admin-login" element={<Login />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
