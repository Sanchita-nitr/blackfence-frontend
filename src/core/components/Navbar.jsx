// Navbar.jsx – With Vulnerabilities added to PerimeterFence dropdown (in the middle)

import { Bell, Check, ChevronDown, LogOut } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/Logo.svg";
import UserListLogo from "../../assets/UserListLogo.svg";
import { clearAuth, logoutUser } from "../../Store/Login/LoginSlice";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("BrandFence");
  const [displayRightTab, setDisplayRightTab] = useState("Dashboard");
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const dropdownRef = useRef(null);

  const { roles, modulesData = [] } = useSelector((state) => state.auth);

  const role = String(roles || "")
    .toLowerCase()
    .trim();
  const allowedModules = modulesData.map((m) => String(m).toLowerCase());

  const isSuperAdmin = role === "super admin";
  const isAdminOrClientAdmin = role === "admin" || role === "client admin";

  const config = {
    leftBgColor: "bg-[#000000]",
    rightBgColor: "bg-gray-50 ",
    navItemsBgColor: "bg-gray-950",
    activeNavTextColor: "text-white",
    inactiveNavTextColor: "text-gray-400",
    rightNavActiveColor: "text-blue-600",
    rightNavInactiveColor: "text-gray-600",
    userAvatarBgColor: "bg-blue-600",
    notificationIconColor: "text-gray-600",
    fontSize: "14px",
    fontWeight: 500,
    fontFamily: "system-ui, -apple-system, sans-serif",
    logoHeight: "h-8",
    avatarSize: "w-9 h-9",
    showCurvedTransition: true,
  };

  const navItems = useMemo(() => {
    const allItems = [
      { label: "Home", route: "/admin/commandcenter", key: "home" },
      {
        label: "BrandFence",
        route: "/brandfence/dashboard",
        key: "brandfence",
      },
      {
        label: "BreachFence",
        route: "/breachfence/dashboard",
        key: "breachfence",
      },
      {
        label: "PerimeterFence",
        route: "/perimeterfence/dashboard",
        key: "perimeterfence",
      },
      { label: "BotFence", route: "/botfence/dashboard", key: "botfence" },
    ];

    if (isSuperAdmin) return allItems;

    return allItems.filter(
      (item) => item.key === "home" || allowedModules.includes(item.key)
    );
  }, [isSuperAdmin, allowedModules]);

  const rightNavTemplates = useMemo(
    () => ({
      brandfence: [
        {
          label: "Dashboard",
          path: "dashboard",
          hasDropdown: true,
          dropdownItems: [
            { label: "Dashboard", path: "dashboard" },
            { label: "Threat Intelligence", path: "threat-intelligence" },
          ],
        },
        { label: "Takedowns", path: "takedowns" },
        { label: "Reports", path: "reports" },
      ],
      breachfence: [
        {
          label: "Dashboard",
          path: "dashboard",
          hasDropdown: true,
          dropdownItems: [
            { label: "Dashboard", path: "dashboard" },
            { label: "Threat Intelligence", path: "threat-intelligence" },
          ],
        },
        { label: "Takedowns", path: "takedowns" },
        { label: "Reports", path: "reports" },
      ],

      netfence: [
        { label: "Dashboard", path: "dashboard" },
        { label: "Threat Intelligence", path: "threat-intelligence" },
      ],

      perimeterfence: [
        {
          label: "Dashboard",
          path: "dashboard",
          hasDropdown: true,
          dropdownItems: [
            { label: "Dashboard", path: "dashboard" },
            { label: "Targets", path: "targets" },
            { label: "Vulnerabilities", path: "vulnerabilities" },
            { label: "Projects", path: "projects" }, // ← NEW: Added in the middle
            { label: "Scan History", path: "scan-history" },
            { label: "To Do", path: "todo" },
            { label: "Organisation", path: "organisation" },
            { label: "Scan Engine", path: "scan-engine" },
          ],
        },
      ],
      botfence: [
        { label: "Dashboard", path: "dashboard" },
        {
          label: "Session & Behaviour Analysis",
          path: "session-and-behaviour-analysis",
        },
        { label: "Network Map", path: "network-map" },
        { label: "Traffic", path: "traffic" },
        { label: "Policies", path: "policies" },
        { label: "Onboarding", path: "/onboarding" },
      ],
    }),
    []
  );

  // Close dropdown outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Sync URL → correct tab label
  useEffect(() => {
    const segments = location.pathname.split("/").filter(Boolean);
    if (segments.length < 2) return;

    // const moduleKey = segments[0].toLowerCase();
    const moduleKey =
      segments[0].toLowerCase() === "admin"
        ? "home"
        : segments[0].toLowerCase();
    const subPath = segments[1];

    // Left tab
    const leftItem = navItems.find((i) => i.key === moduleKey);
    if (leftItem) setActiveTab(leftItem.label);

    // Find label to display
    const template =
      rightNavTemplates[moduleKey] || rightNavTemplates.brandfence;
    let label = "Dashboard";

    for (const item of template) {
      if (item.dropdownItems) {
        const match = item.dropdownItems.find((d) => d.path === subPath);
        if (match) {
          label = match.label;
          break;
        }
      }
      if (item.path === subPath) {
        label = item.label;
        break;
      }
    }

    setDisplayRightTab(label);
  }, [location.pathname, navItems, rightNavTemplates]);

  const getCurrentModuleKey = () => {
    const seg = location.pathname.split("/").filter(Boolean);
    return (
      navItems.find((i) => i.key === seg[0]?.toLowerCase())?.key || "brandfence"
    );
  };

  const getRightNavItems = () => {
    const moduleKey = getCurrentModuleKey();
    const template =
      rightNavTemplates[moduleKey] || rightNavTemplates.brandfence;
    return template.map((item) => ({
      ...item,
      route: `/${moduleKey}/${item.path}`,
      dropdownItems: item.dropdownItems?.map((d) => ({
        ...d,
        route: `/${moduleKey}/${d.path}`,
      })),
    }));
  };

  const handleLeftNavClick = (label, route) => {
    setActiveTab(label);
    setDisplayRightTab("Dashboard");
    setOpenDropdown(null);
    navigate(route);
  };

  const handleRightNavClick = (label, route, hasDropdown) => {
    if (hasDropdown) {
      setOpenDropdown(openDropdown === label ? null : label);
    } else {
      setDisplayRightTab(label);
      setOpenDropdown(null);
      navigate(route);
    }
  };

  const handleDropdownItemClick = (childLabel, route) => {
    setDisplayRightTab(childLabel);
    setOpenDropdown(null);
    navigate(route);
  };

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      setIsUserMenuOpen(false);

      await dispatch(logoutUser()).unwrap();

      navigate("/", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
      dispatch(clearAuth());
      navigate("/", { replace: true });
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleUserManage = () => {
    setIsUserMenuOpen(false);
    navigate("/usermanagement", { replace: true });
  };

  const rightNavItems = getRightNavItems();

  return (
    <>
      <nav
        className="relative flex items-center justify-between text-gray-300"
        style={{ fontFamily: config.fontFamily }}
      >
        {/* Left Section */}
        <div className={`flex items-center ${config.leftBgColor}`}>
          <div className="flex items-center px-4 py-3">
            <img src={logo} alt="BLACK FENCE" className={config.logoHeight} />
          </div>

          <div
            className={`${config.navItemsBgColor} rounded-full flex items-center px-1 py-1.5 mr-2`}
          >
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleLeftNavClick(item.label, item.route)}
                className={`px-4 py-1.5 rounded-full font-medium transition-all ${
                  activeTab === item.label
                    ? config.activeNavTextColor
                    : config.inactiveNavTextColor + " hover:text-white"
                }`}
                style={{
                  fontSize: config.fontSize,
                  fontWeight: config.fontWeight,
                  background:
                    activeTab === item.label
                      ? "linear-gradient(89.91deg, #033884 0.07%, #2997FF 112.76%)"
                      : "transparent",
                  color: activeTab === item.label ? "#FFFFFF" : "",
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {config.showCurvedTransition && (
            <div className="relative h-full" style={{ width: "30px" }}>
              <div className="relative w-[62px] h-[62px] bg-gray-100">
                <svg
                  className="absolute top-0 w-full h-full right-2"
                  viewBox="0 0 32 56"
                  preserveAspectRatio="none"
                >
                  <path d="M16 0 A16 28 0 0 1 16 56 H0 V0 Z" fill="black" />
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Right Section */}
        <div
          className={`flex-1 ${config.rightBgColor} flex items-center justify-between px-4 py-3 ml-7`}
        >
          <div className="flex items-center space-x-8" ref={dropdownRef}>
            {rightNavItems.map((item) => {
              const isActive =
                displayRightTab === item.label ||
                item.dropdownItems?.some((d) => d.label === displayRightTab);

              return (
                <div key={item.label} className="relative">
                  <button
                    onClick={() =>
                      handleRightNavClick(
                        item.label,
                        item.route,
                        item.hasDropdown
                      )
                    }
                    className="relative flex items-center font-medium group"
                    style={{
                      fontSize: config.fontSize,
                      fontWeight: config.fontWeight,
                    }}
                  >
                    <span
                      className={`${
                        isActive
                          ? config.rightNavActiveColor
                          : `${config.rightNavInactiveColor} hover:text-gray-900`
                      }`}
                    >
                      {isActive &&
                      item.hasDropdown &&
                      item.dropdownItems?.some(
                        (d) => d.label === displayRightTab
                      )
                        ? displayRightTab
                        : item.label}
                    </span>

                    {item.hasDropdown && (
                      <ChevronDown
                        className={`w-4 h-4 ml-1 transition-transform ${
                          openDropdown === item.label ? "rotate-180" : ""
                        } ${
                          isActive
                            ? config.rightNavActiveColor
                            : config.rightNavInactiveColor
                        }`}
                      />
                    )}

                    {isActive && (
                      <div
                        className={`absolute -bottom-3 left-0 right-0 h-0.5 ${config.rightNavActiveColor.replace(
                          "text-",
                          "bg-"
                        )}`}
                      />
                    )}
                  </button>

                  {/* Dropdown */}
                  {item.hasDropdown && openDropdown === item.label && (
                    <div className="absolute left-0 z-50 w-48 py-1 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg top-full">
                      {item.dropdownItems?.map((dropItem) => (
                        <button
                          key={dropItem.path}
                          onClick={() =>
                            handleDropdownItemClick(
                              dropItem.label,
                              dropItem.route
                            )
                          }
                          className={`block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors ${
                            displayRightTab === dropItem.label
                              ? "bg-gray-100 font-medium"
                              : ""
                          }`}
                          style={{
                            fontSize: config.fontSize,
                            fontWeight: config.fontWeight,
                          }}
                        >
                          {dropItem.label}
                          {displayRightTab === dropItem.label && (
                            <Check className="inline w-4 h-4 ml-2" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* User Controls */}
          <div className="flex items-center space-x-4">
            <button className="relative p-2 transition-colors rounded-lg hover:bg-gray-200">
              <Bell className={`w-5 h-5 ${config.notificationIconColor}`} />
            </button>

            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className={`${config.avatarSize} ${config.userAvatarBgColor} text-white rounded-full flex items-center justify-center font-medium hover:opacity-90 transition-opacity`}
                style={{
                  fontSize: config.fontSize,
                  fontWeight: config.fontWeight,
                }}
                disabled={isLoggingOut}
              >
                AK
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 z-50 w-48 py-1 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                  {(isSuperAdmin || isAdminOrClientAdmin) && (
                    <button
                      onClick={handleUserManage}
                      className="flex items-center w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100"
                    >
                      <img src={UserListLogo} className="w-4 h-4 mr-2" />
                      User Management
                    </button>
                  )}
                  <button
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="flex items-center w-full px-4 py-2 text-left text-gray-700 transition-colors hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      fontSize: config.fontSize,
                      fontWeight: config.fontWeight,
                    }}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    {isLoggingOut ? "Logging out..." : "Logout"}
                  </button>
                  {(isSuperAdmin ||
                    isAdminOrClientAdmin ||
                    allowedModules.includes("profile")) && (
                    <button
                      onClick={() => {
                        navigate("/profile");
                        setIsUserMenuOpen(false);
                      }}
                      className="flex items-center w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100"
                    >
                      Profile
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
      <Outlet />
    </>
  );
};

export default Navbar;
