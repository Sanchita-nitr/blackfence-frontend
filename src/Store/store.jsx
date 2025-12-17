// src/Store/store.js
import { configureStore } from "@reduxjs/toolkit";
import OverviewDashboardReducer from "./Brandfence/API/DashboardSlice";
import ThreatsReducer from "./Brandfence/API/ThreatsSlice";
import LoginReducer from "./Login/LoginSlice";
import BreachOverviewDashboardReducer from "./Breachfence/BreachDashboardSlice";
import BreachThreatsReducer from "./Breachfence/BreachThreatsSlice";
import UserManageReducer from "./UserManagement/UserManageSlice";
import ClientReducer from "./UserManagement/ClientSlice";

const store = configureStore({
  reducer: {
    OverviewDashboard: OverviewDashboardReducer,
    ThreatsIntelligence: ThreatsReducer,
    auth: LoginReducer,
    BreachOverviewDashboard: BreachOverviewDashboardReducer,
    BreachThreatsIntelligence: BreachThreatsReducer,
    UserManagement: UserManageReducer,
    Client: ClientReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
