
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useState, useEffect, useContext } from "react";

// Admin pages
import AdminLogin from "../admin/pages/AdminLogin";
import Dashboard from "../admin/pages/Dashboard";
import ResetPassword from "../admin/pages/ResetPassword";

// User pages
import Home from "../pages/user/Home";
import About from "../pages/user/About";
import PrivacyPolicy from "../pages/user/PrivacyPolicy";
import CompanyPolicy from "../pages/user/CompanyPolicy";
import Login from "../pages/user/Login";
import Register from "../pages/user/Register";
import Profile from "../pages/user/Profile";
import Layout from "../components/Layout";
import ForgetPassword from "../pages/user/Forget-Password";
import Confirmation from "../pages/user/Confirmation";
import { AuthContext } from "../context/AuthContext";
import Nopage from "../pages/Nopage/Nopage";
import ScrollToTop from "../components/ScrollTop";
import PageFadeWrapper from "../components/PagefadeWrapper";
import Heart from '../components/Heart';
import ProfileCard from "../pages/user/ProfileCard";

export default function AppRoutes() {
  // --- Admin Authentication ---
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const navigate = useNavigate()

  useEffect(() => {
    const authState = localStorage.getItem("isAdminAuthenticated");
    if (authState === "true") {
      setIsAdminAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem("isAdminAuthenticated", isAdminAuthenticated);
  }, [isAdminAuthenticated]);

  function handleAdminLogout() {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem("isAdminAuthenticated");
    localStorage.removeItem('token')
    localStorage.removeItem('admin');
    navigate('/admin', {replace: true})
  }

  // --- User Authentication from Context ---
  const { isLogged } = useContext(AuthContext);

  return (
    <>
      {/* Shared wrappers for user side */}
      <ScrollToTop />
      <PageFadeWrapper>
        <Heart />

        <Routes>
          {/* ========== USER ROUTES ========== */}
          <Route element={<Layout />}>
          
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/company-policy" element={<CompanyPolicy />} />
            <Route path="/forget-password" element={<ForgetPassword />} />

            <Route
              path="/login"
              element={!isLogged ? <Login /> : <Navigate to="/profile" />}
            />
            <Route
              path="/register"
              element={!isLogged ? <Register /> : <Navigate to="/profile" />}
            />
            <Route
              path="/confirmation"
              element={!isLogged ? <Confirmation /> : <Navigate to="/profile" />}
            />
            <Route path="/profile/:id" element={<ProfileCard />} />
            <Route
              path="/profile"
              element={isLogged ? <Profile /> : <Navigate to="/login" />}
            />
          </Route>

          {/* ========== ADMIN ROUTES ========== */}
          <Route
            path="/admin"
            element={<AdminLogin setIsAuthenticated={setIsAdminAuthenticated} />}
          />
          <Route
            path="/admin/reset-password"
            element={
              <ResetPassword setIsAuthenticated={setIsAdminAuthenticated} />
            }
          />
          <Route
            path="/admin-dashboard"
            element={
              isAdminAuthenticated ? (
                <Dashboard onLogout={handleAdminLogout} />
              ) : (
                <Navigate to="/admin" replace />
              )
            }
          />

          {/* ========== CATCH ALL ========== */}
          <Route path="*" element={<Nopage />} />
        </Routes>
      </PageFadeWrapper>
    </>
  );
}
