// src/App.jsx
import { BrowserRouter as Router } from "react-router-dom";
import AppRouter from "./routes/AppRouter";
import Navbar from "./core/components/Navbar"; // ✅ Import your Navbar

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* ✅ Navbar on top */}
        {/* <Navbar /> */}

        {/* ✅ Main content area */}
        <main className="flex-1">
          <AppRouter />
        </main>
      </div>
    </Router>
  );
}
