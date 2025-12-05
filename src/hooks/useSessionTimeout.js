// hooks/useInactivityLogout.js
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { clearAuth } from "../Store/Login/LoginSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const INACTIVITY_LIMIT = 10 * 60 * 1000; // 10 min for testing

export const useInactivityLogout = ({ enabled = true } = {}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!enabled) return;

    let timeoutId;

    const resetTimer = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(logout, INACTIVITY_LIMIT);
    };

    const logout = () => {
      dispatch(clearAuth());
      navigate("/", { replace: true });

      toast.error("⚠️ Session expired due to inactivity!", {
        theme: "colored",
        autoClose: 3000,
      });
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

    resetTimer();

    events.forEach((event) =>
      window.addEventListener(event, handleActivity, true)
    );

    return () => {
      clearTimeout(timeoutId);
      events.forEach((event) =>
        window.removeEventListener(event, handleActivity, true)
      );
    };
  }, [enabled, dispatch, navigate]);
};
