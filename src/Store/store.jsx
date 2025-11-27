import { configureStore } from "@reduxjs/toolkit";
import OverviewDashboardReducer from "./Brandfence/API/DashboardSlice";
import ThreatsReducer from "./Brandfence/API/ThreatsSlice";
import LoginReducer from "./Login/LoginSlice";   // ✅ ADD THIS
import BreachOverviewDashboardReducer from "./Breachfence/BreachDashboardSlice";
import BreachThreatsReducer from "./Breachfence/BreachThreatsSlice";

export const Store = configureStore({
  reducer: {
    OverviewDashboard: OverviewDashboardReducer,
    ThreatsIntelligence: ThreatsReducer,
    
    auth: LoginReducer,   // ✅ ADD THIS (this matches your selector: state.auth)
    BreachOverviewDashboard: BreachOverviewDashboardReducer,
    BreachThreatsIntelligence: BreachThreatsReducer,
  },

  // If needed, enable this:
  // middleware: (getDefaultMiddleware) =>
  //   getDefaultMiddleware({
  //     serializableCheck: false,
  //   }),
});

export default Store;
