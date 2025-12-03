// hooks/useInactivityLogout.js
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { clearAuth } from "../Store/Login/LoginSlice";
import { useNavigate } from "react-router-dom";

const INACTIVITY_LIMIT = 30 * 60 * 1000; // 30 minutes

export const useInactivityLogout = ({ enabled = true } = {}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // ← If not enabled → do nothing
    if (!enabled) return;

    let timeoutId;

    const resetTimer = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(logout, INACTIVITY_LIMIT);
    };

    const logout = () => {
      dispatch(clearAuth());
      navigate("/", { replace: true });
      alert("Session expired. You have been logged out due to inactivity.");
    };

    const events = [
      "mousemove",
      "mousedown",
      "keypress",
      "scroll",
      "touchstart",
      "click",
      "keydown",
    ];

    const handleActivity = () => resetTimer();

    // Start the timer
    resetTimer();

    events.forEach((event) => {
      window.addEventListener(event, handleActivity, true);
    });

    // Cleanup
    return () => {
      clearTimeout(timeoutId);
      events.forEach((event) => {
        window.removeEventListener(event, handleActivity, true);
      });
    };
  }, [enabled, dispatch, navigate]);
};