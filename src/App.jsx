import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ApplicationForm from "./pages/ApplicationForm";
import ApplicationStatus from "./pages/ApplicationStatus";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/apply" element={<ApplicationForm />} />
          <Route path="/status" element={<ApplicationStatus />} />
          <Route path="*" element={<div className="rounded-xl bg-white p-8 text-center">Page not found.</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}