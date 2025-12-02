import { Routes, Route } from "react-router-dom";
import Login from "../ui/pages/auth/login";
import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "../ui/pages/admin/dashboard";

function Router() {
  return (
    <Routes>
      <Route path="/auth/login" element={<Login />} />

    <Route 
        path="/admin/dashboard"
        element={
            <ProtectedRoute>
                <Dashboard/>
            </ProtectedRoute>
        }
    />

    </Routes>
    
  );
}

export default Router;
