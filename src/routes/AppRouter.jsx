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

// Lazy loaded modules
const Botfence = lazy(() => import("../modules/botfence"));
const Perimeterfence = lazy(() => import("../modules/perimeterfence"));
const Breachfence = lazy(() => import("../modules/breachfence"));
const Brandfence = lazy(() => import("../modules/brandfence"));
const Usermanagement = lazy(() => import("../modules/usermanagement"));

export default function AppRouter() {
  const { isAuthenticated, isLoading, roles } = useSelector(
    (state) => state.auth
  );

  const { modulesData = [] } = useSelector((state) => state.auth);
  // console.log(roles, modulesData);

  // normalize
  const role = String(roles || "").toLowerCase();
  const allowedModules = modulesData.map((m) => String(m).toLowerCase());

  // ROLE OVERRIDE (SHOW ALL)
  const isPrivilegedRole =
    role === "Super Admin" ||
    role === "Admin" ||
    role === "Client Admin" ||
    role === "super admin" ||
    role === "admin" ||
    role === "client admin";

  useInactivityLogout({ enabled: isAuthenticated });

  if (isLoading) return <LoadingSpinner />;

  // default landing page
  const getDefaultRoute = () => {
    if (isPrivilegedRole) return "/brandfence/dashboard";

    if (allowedModules.includes("brandfence")) return "/brandfence/dashboard";
    if (allowedModules.includes("breachfence")) return "/breachfence/dashboard";
    if (allowedModules.includes("perimeterfence"))
      return "/perimeterfence/dashboard";
    if (allowedModules.includes("botfence")) return "/botfence/dashboard";
    if (allowedModules.includes("profile")) return "/profile";
    if (allowedModules.includes("onboarding")) return "/onboarding";

    return "/";
  };
  // console.log(role, isPrivilegedRole);

  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable={false}
      />

      {isAuthenticated && <Navbar />}

      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* Root */}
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

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            {/* PRIVILEGED ROLES → ALL ROUTES */}
            {isPrivilegedRole && (
              <>
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/usermanagement" element={<Usermanagement />} />

                <Route path="/brandfence/*" element={<Brandfence />} />
                <Route path="/breachfence/*" element={<Breachfence />} />
                <Route path="/perimeterfence/*" element={<Perimeterfence />} />
                <Route path="/botfence/*" element={<Botfence />} />
              </>
            )}

            {/* NON-PRIVILEGED → MODULE-BASED */}
            {!isPrivilegedRole && (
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

          {/* fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
