import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import LoadingSpinner from "../core/components/Loader";
import Login from "../pages/Login/Login";
import ProtectedRoute from "./ProtectedRoute";
import Navbar from "../core/components/Navbar";
import { useInactivityLogout } from "../hooks/useSessionTimeout";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Onboarding from "../pages/Login/Onboarding";
import ProfilePage from "../pages/Login/ProfilePage";
import BlackFenceOverview from "../pages/Login/BlackFenceOverview";
import CommandCenter from "../pages/Login/CommandCenter";

/* Lazy loaded modules */
const Botfence = lazy(() => import("../modules/botfence"));
const Perimeterfence = lazy(() => import("../modules/perimeterfence"));
const Breachfence = lazy(() => import("../modules/breachfence"));
const Brandfence = lazy(() => import("../modules/brandfence"));
const Usermanagement = lazy(() => import("../modules/usermanagement"));

export default function AppRouter() {
  const {
    isAuthenticated,
    isLoading,
    roles,
    modulesData = [],
  } = useSelector((state) => state.auth);

  /* ---------------- NORMALIZE ---------------- */
  const role = String(roles || "")
    .toLowerCase()
    .trim();
  const allowedModules = modulesData.map((m) => String(m).toLowerCase());

  /* ---------------- ROLE FLAGS ---------------- */
  const isSuperAdmin = role === "super admin" || role === "Super Admin";

  const isAdminOrClientAdmin =
    role === "admin" ||
    role === "client admin" ||
    role === "Admin" ||
    role === "Client Admin";

  useInactivityLogout({ enabled: isAuthenticated });

  if (isLoading) return <LoadingSpinner />;

  /* ---------------- DEFAULT ROUTE ---------------- */
  const getDefaultRoute = () => {
    // if (isSuperAdmin) return "/brandfence/dashboard";
    if (isSuperAdmin) return "/admin/overview";

    if (isAdminOrClientAdmin) {
      if (allowedModules.includes("brandfence")) return "/brandfence/dashboard";
      if (allowedModules.includes("breachfence"))
        return "/breachfence/dashboard";
      if (allowedModules.includes("perimeterfence"))
        return "/perimeterfence/dashboard";
      if (allowedModules.includes("botfence")) return "/botfence/dashboard";
      return "/usermanagement";
    }

    if (allowedModules.includes("brandfence")) return "/brandfence/dashboard";
    if (allowedModules.includes("breachfence")) return "/breachfence/dashboard";
    if (allowedModules.includes("perimeterfence"))
      return "/perimeterfence/dashboard";
    if (allowedModules.includes("botfence")) return "/botfence/dashboard";
    if (allowedModules.includes("profile")) return "/profile";
    if (allowedModules.includes("onboarding")) return "/onboarding";

    return "/";
  };

  return (
    <>
      <ToastContainer position="top-center" autoClose={2500} />

      {isAuthenticated && <Navbar />}

      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* ROOT */}
          <Route
            path="/"
            element={
              !isAuthenticated ? (
                <Login />
              ) : (
                <Navigate to={getDefaultRoute()} replace />
              )
            }
          />

          {/* PROTECTED */}
          <Route element={<ProtectedRoute />}>
            {/* ================= SUPER ADMIN ================= */}
            {isSuperAdmin && (
              <>
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/usermanagement" element={<Usermanagement />} />
                <Route path="/brandfence/*" element={<Brandfence />} />
                <Route path="/breachfence/*" element={<Breachfence />} />
                <Route path="/perimeterfence/*" element={<Perimeterfence />} />
                <Route path="/botfence/*" element={<Botfence />} />
                <Route
                  path="/admin/overview"
                  element={<BlackFenceOverview />}
                />
                <Route
                  path="/admin/command-center"
                  element={<CommandCenter />}
                />
              </>
            )}

            {/* ================= ADMIN / CLIENT ADMIN ================= */}
            {isAdminOrClientAdmin && !isSuperAdmin && (
              <>
                {/* ALWAYS AVAILABLE */}
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/usermanagement" element={<Usermanagement />} />

                {/* MODULE-BASED */}
                {allowedModules.includes("brandfence") && (
                  <Route path="/brandfence/*" element={<Brandfence />} />
                )}
                {allowedModules.includes("breachfence") && (
                  <Route path="/breachfence/*" element={<Breachfence />} />
                )}
                {allowedModules.includes("perimeterfence") && (
                  <Route
                    path="/perimeterfence/*"
                    element={<Perimeterfence />}
                  />
                )}
                {allowedModules.includes("botfence") && (
                  <Route path="/botfence/*" element={<Botfence />} />
                )}
              </>
            )}

            {/* ================= OTHER ROLES ================= */}
            {!isSuperAdmin && !isAdminOrClientAdmin && (
              <>
                {allowedModules.includes("onboarding") && (
                  <Route path="/onboarding" element={<Onboarding />} />
                )}
                {allowedModules.includes("profile") && (
                  <Route path="/profile" element={<ProfilePage />} />
                )}
                {allowedModules.includes("usermanagement") && (
                  <Route path="/usermanagement" element={<Usermanagement />} />
                )}

                {allowedModules.includes("brandfence") && (
                  <Route path="/brandfence/*" element={<Brandfence />} />
                )}
                {allowedModules.includes("breachfence") && (
                  <Route path="/breachfence/*" element={<Breachfence />} />
                )}
                {allowedModules.includes("perimeterfence") && (
                  <Route
                    path="/perimeterfence/*"
                    element={<Perimeterfence />}
                  />
                )}
                {allowedModules.includes("botfence") && (
                  <Route path="/botfence/*" element={<Botfence />} />
                )}
              </>
            )}
          </Route>

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
