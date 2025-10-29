// src/routes/AppRouter.jsx
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
// import NotFound from "../pages/NotFound";

// Lazy load only the modules you want
const Breachfence = lazy(() => import("../modules/breachfence"));
const Brandfence = lazy(() => import("../modules/brandfence"));

export default function AppRouter() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/breachfence/*" element={<Breachfence />} />
        <Route path="/brandfence/*" element={<Brandfence />} />
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </Suspense>
  );
}
