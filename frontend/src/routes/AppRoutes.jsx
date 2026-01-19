import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../components/login/login";
import CitizenDashboard from "../pages/CitizenDashboard/CitizenDashboard";
import OfficerDashboard from "../pages/OfficerDashboard/OfficerDashboard";
import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/citizen"
        element={
          <ProtectedRoute role="citizen">
            <CitizenDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/officer"
        element={
          <ProtectedRoute role="officer">
            <OfficerDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
