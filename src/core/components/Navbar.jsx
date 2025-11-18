// src/core/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Bell, ChevronDown } from 'lucide-react';
import logo from '../../assets/Logo.svg';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('BrandFence');
  const [activeRightTab, setActiveRightTab] = useState('Dashboard');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // ────────────────────────────── CONFIG ──────────────────────────────
  const config = {
    leftBgColor: 'bg-[#000000]',
    rightBgColor: 'bg-gray-50',
    navItemsBgColor: 'bg-gray-950',
    activeNavTextColor: 'text-white',
    inactiveNavTextColor: 'text-gray-400',
    rightNavActiveColor: 'text-blue-600',
    rightNavInactiveColor: 'text-gray-600',
    userAvatarBgColor: 'bg-blue-600',
    notificationIconColor: 'text-gray-600',
    fontSize: '14px',
    fontWeight: 500,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    logoHeight: 'h-8',
    avatarSize: 'w-9 h-9',
    showCurvedTransition: true,
  };

  // ─────────────────────── LEFT NAV (MODULES) ───────────────────────
  const navItems = [
    { label: 'BrandFence', route: '/brandfence/dashboard', key: 'brandfence' },
    { label: 'BreachFence', route: '/breachfence/dashboard', key: 'breachfence' },
    { label: 'PerimeterFence', route: '/perimeterfence/dashboard', key: 'perimeterfence' },
    { label: 'NetFence', route: '/netfence/dashboard', key: 'netfence' },
    { label: 'BotFence', route: '/botfence/dashboard', key: 'botfence' },
  ];

  // ─────────────────────── RIGHT NAV TEMPLATE ───────────────────────
  const rightNavItemsTemplate = [
    {
      label: 'Dashboard',           // This is now just the dropdown trigger
      path: null,                   // No direct route
      hasDropdown: true,
      dropdownItems: [
        { label: 'Dashboard', path: 'dashboard' },               // Main Dashboard
        { label: 'Threat Intelligence', path: 'threat-intelligence' },
      ],
    },
    { label: 'Takedowns', path: 'takedowns', hasDropdown: false },
    { label: 'Reports', path: 'reports', hasDropdown: false },
  ];

  // ─────────────────────── HELPERS ───────────────────────
  const getCurrentModuleKey = () => {
    const current = navItems.find(item => item.label === activeTab);
    return current ? current.key : 'brandfence';
  };

  const getRightNavItems = () => {
    const moduleKey = getCurrentModuleKey();
    return rightNavItemsTemplate.map(item => ({
      ...item,
      route: item.path ? `/${moduleKey}/${item.path}` : null,
      dropdownItems: item.dropdownItems?.map(sub => ({
        ...sub,
        route: `/${moduleKey}/${sub.path}`,
      })),
    }));
  };

  // ─────────────────────── URL → STATE SYNC ───────────────────────
  useEffect(() => {
    const segments = location.pathname.split('/').filter(Boolean);

    if (segments.length >= 1) {
      const module = segments[0].toLowerCase();
      const left = navItems.find(i => i.key === module);
      if (left) setActiveTab(left.label);
    }

    if (segments.length >= 2) {
      const sub = segments[1];

      // Check if it's a top-level tab (Takedowns, Reports)
      const topMatch = rightNavItemsTemplate.find(i => i.path === sub && !i.hasDropdown);
      if (topMatch) {
        setActiveRightTab(topMatch.label);
        return;
      }

      // If inside dropdown (dashboard or threat-intelligence)
      const dash = rightNavItemsTemplate[0];
      const inDropdown = dash.dropdownItems?.some(d => d.path === sub);
      if (inDropdown) {
        setActiveRightTab('Dashboard'); // Keep Dashboard highlighted
      }
    } else {
      setActiveRightTab('Dashboard');
    }
  }, [location.pathname]);

  // ─────────────────────── HANDLERS ───────────────────────
  const handleLeftNavClick = (label, route) => {
    setActiveTab(label);
    setActiveRightTab('Dashboard');
    navigate(route);
  };

  const handleRightNavClick = (label, route) => {
    setActiveRightTab(label);
    setIsDropdownOpen(false);
    navigate(route);
  };

  const handleDropdownItemClick = (route) => {
    setIsDropdownOpen(false);
    navigate(route);
  };

  const rightNavItems = getRightNavItems();

  // ─────────────────────── RENDER ───────────────────────
  return (
    <nav
      className="text-gray-300 flex items-center justify-between relative"
      style={{ fontFamily: config.fontFamily }}
    >
      {/* LEFT SECTION */}
      <div className={`flex items-center ${config.leftBgColor}`}>
        <div className="flex items-center px-4 py-3">
          <img src={logo} alt="BLACK FENCE" className={config.logoHeight} />
        </div>

        <div className={`${config.navItemsBgColor} rounded-full flex items-center px-1 py-1.5 mr-2`}>
          {navItems.map(item => (
            <button
              key={item.key}
              onClick={() => handleLeftNavClick(item.label, item.route)}
              className={`px-4 py-1.5 rounded-full font-medium transition-all ${
                activeTab === item.label
                  ? config.activeNavTextColor
                  : `${config.inactiveNavTextColor} hover:text-white`
              }`}
              style={{
                fontSize: config.fontSize,
                lineHeight: '20px',
                fontWeight: config.fontWeight,
                background:
                  activeTab === item.label
                    ? 'linear-gradient(89.91deg, #033884 0.07%, #2997FF 112.76%)'
                    : 'transparent',
                color: activeTab === item.label ? '#FFFFFF' : undefined,
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {config.showCurvedTransition && (
          <div className="relative h-full" style={{ width: '30px' }}>
            <div className="relative w-[62px] h-[62px] bg-gray-100">
              <svg className="absolute top-0 right-2 h-full w-full" viewBox="0 0 32 56" preserveAspectRatio="none">
                <path d="M16 0 A16 28 0 0 1 16 56 H0 V0 Z" fill="black" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* RIGHT SECTION */}
      <div className={`flex-1 ${config.rightBgColor} flex items-center justify-between px-4 py-3 ml-7`}>
        <div className="flex items-center space-x-8">
          {rightNavItems.map(item => (
            <div key={item.label} className="relative">
              {/* TOP-LEVEL BUTTON */}
              <button
                onClick={() => {
                  if (item.hasDropdown) {
                    setIsDropdownOpen(prev => !prev);
                  } else if (item.route) {
                    handleRightNavClick(item.label, item.route);
                  }
                }}
                className="relative font-medium flex items-center group"
                style={{
                  fontSize: config.fontSize,
                  lineHeight: '20px',
                  fontWeight: config.fontWeight,
                }}
              >
                <span
                  className={`${
                    activeRightTab === item.label
                      ? config.rightNavActiveColor
                      : `${config.rightNavInactiveColor} hover:text-gray-900`
                  }`}
                >
                  {item.label}
                </span>

                {item.hasDropdown && (
                  <ChevronDown
                    className={`w-4 h-4 ml-1 transition-transform ${
                      isDropdownOpen ? 'rotate-180' : ''
                    } ${
                      activeRightTab === item.label
                        ? config.rightNavActiveColor
                        : config.rightNavInactiveColor
                    }`}
                  />
                )}

                {/* Underline for active tab */}
                {activeRightTab === item.label && (
                  <div
                    className={`absolute -bottom-3 left-0 right-0 h-0.5 ${config.rightNavActiveColor.replace(
                      'text-',
                      'bg-'
                    )}`}
                  />
                )}
              </button>

              {/* DROPDOWN MENU */}
              {item.hasDropdown && isDropdownOpen && (
                <div className="absolute top-full mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  {item.dropdownItems.map(sub => (
                    <button
                      key={sub.label}
                      onClick={() => handleDropdownItemClick(sub.route)}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                      style={{
                        fontSize: config.fontSize,
                        lineHeight: '20px',
                        fontWeight: config.fontWeight,
                      }}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* USER CONTROLS */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => console.log('Notification clicked')}
            className="p-2 rounded-lg hover:bg-gray-200 transition-colors relative"
          >
            <Bell className={`w-5 h-5 ${config.notificationIconColor}`} />
          </button>

          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(prev => !prev)}
              className={`${config.avatarSize} ${config.userAvatarBgColor} text-white rounded-full flex items-center justify-center font-medium hover:opacity-90 transition-opacity`}
              style={{
                fontSize: config.fontSize,
                lineHeight: '20px',
                fontWeight: config.fontWeight,
              }}
            >
              AK
            </button>

            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100" style={{ fontSize: config.fontSize, lineHeight: '20px', fontWeight: config.fontWeight }}>
                  Profile
                </a>
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100" style={{ fontSize: config.fontSize, lineHeight: '20px', fontWeight: config.fontWeight }}>
                  Settings
                </a>
                <hr className="border-gray-200 my-1" />
                <button
                  onClick={() => {
                    localStorage.setItem('isAuthenticated', 'false');
                    window.location.href = '/';
                  }}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                  style={{ fontSize: config.fontSize, lineHeight: '20px', fontWeight: config.fontWeight }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;