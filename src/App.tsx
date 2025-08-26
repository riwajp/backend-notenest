import { BrowserRouter, Routes, Route } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import NotesDashboard from "./components/Dashboard";
import SharedNote from "./components/SharedNote";
import AuthForm from "./components/AuthForm";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AuthForm mode="login" />} />
        <Route path="/signup" element={<AuthForm mode="signup" />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <NotesDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/shared/:token" element={<SharedNote />} />
      </Routes>
    </BrowserRouter>
  );
}
