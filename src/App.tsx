import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import MemberDashboard from './pages/MemberDashboard';
import WorkoutDashboard from './pages/WorkoutDashboard';
import NutritionDashboard from './pages/NutritionDashboard';
import BillingCenter from './pages/BillingCenter';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <AppProvider>
      <Toaster position="top-right" expand={true} richColors />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<MemberDashboard />} />
            <Route path="workout" element={<WorkoutDashboard />} />
            <Route path="nutrition" element={<NutritionDashboard />} />
            <Route path="billing" element={<BillingCenter />} />
            <Route path="admin" element={<AdminDashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
