import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashPage from "../pages/onboarding/SplashPage";
import IntroPage from "../pages/onboarding/IntroPage";
import FeaturesPage from "../pages/onboarding/FeaturesPage";
import UnlockPage from "../pages/onboarding/UnlockPage";
import LoginPage from "../pages/auth/LoginPage";
import SignupPage from "../pages/auth/SignupPage";
import ResetPassword from "../pages/auth/ResetPassword";
import Dashboard from "../pages/dashboard/Dashboard";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SplashPage />} />
        <Route path="/intro" element={<IntroPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/unlock" element={<UnlockPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/reset" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}