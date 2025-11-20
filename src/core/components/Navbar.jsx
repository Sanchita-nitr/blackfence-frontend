// Navbar.jsx
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { Bell, ChevronDown } from 'lucide-react';
import logo from '../../assets/Logo.svg';

const Navbar = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
	const [activeTab, setActiveTab] = useState('BrandFence');
	const [activeRightTab, setActiveRightTab] = useState('Dashboard');
	const [openDropdown, setOpenDropdown] = useState(null);
	const dropdownRef = useRef(null);

	// Hardcoded configuration
	const config = {
		leftBgColor: 'bg-[#000000]',
		rightBgColor: 'bg-gray-50 ',
		navItemsBgColor: 'bg-gray-950',
		activeNavBgColor: 'bg-purple-600',
		activeNavTextColor: 'text-white',
		inactiveNavTextColor: 'text-gray-400',
		rightNavActiveColor: 'text-blue-600',
		rightNavInactiveColor: 'text-gray-600',
		userAvatarBgColor: 'bg-blue-600',
		notificationIconColor: 'text-gray-600',
		borderColor: 'border-gray-200',
		fontSize: '14px',
		fontWeight: 500,
		fontFamily: 'system-ui, -apple-system, sans-serif',
		logoHeight: 'h-8',
		avatarSize: 'w-9 h-9',
		showCurvedTransition: true,
	};

	// Hardcoded left navigation items with routes
	const navItems = useMemo(
		() => [
			{
				label: 'BrandFence',
				route: '/brandfence/dashboard',
				key: 'brandfence',
			},
			{
				label: 'BreachFence',
				route: '/breachfence/dashboard',
				key: 'breachfence',
			},
			{
				label: 'PerimeterFence',
				route: '/perimeterfence/dashboard',
				key: 'perimeterfence',
			},
			{ label: 'NetFence', route: '/netfence/dashboard', key: 'netfence' },
			{ label: 'BotFence', route: '/botfence/dashboard', key: 'botfence' },
		],
		[]
	);

	// Right navigation templates per left module (keys match navItems[].key)
	const rightNavTemplates = useMemo(
		() => ({
			brandfence: [
				{ 
					label: 'Dashboard', 
					path: 'dashboard', 
					hasDropdown: true,
					dropdownItems: [
						{ label: 'Threat Intelligence', path: 'threat-intelligence' }
					]
				},
				{ label: 'Takedowns', path: 'takedowns' },
				{ label: 'Reports', path: 'reports' },
			],
			breachfence: [
				{ 
					label: 'Dashboard', 
					path: 'dashboard', 
					hasDropdown: true,
					dropdownItems: [
						{ label: 'Threat Intelligence', path: 'threat-intelligence' }
					]
				},
				{ label: 'Takedowns', path: 'takedowns' },
				{ label: 'Reports', path: 'reports' },
			],
			perimeterfence: [
				{ label: 'Dashboard', path: 'dashboard' },
				{ label: 'Vendor Directory', path: 'vendor-directory' },
				{ label: 'Threat Inbox', path: 'threat-inbox' },
				{ label: 'Reports', path: 'reports' },
			],
			netfence: [
				{ label: 'Dashboard', path: 'dashboard' },
				{ label: 'Network Map', path: 'network-map' },
				{ label: 'Traffic', path: 'traffic' },
				{ label: 'Policies', path: 'policies' },
			],
			botfence: [
				{ label: 'Dashboard', path: 'dashboard' },
				{
					label: 'Session & Behaviour Analysis',
					path: 'session-and-behaviour-analysis',
				},
			],
		}),
		[]
	);

	// Close dropdown when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setOpenDropdown(null);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	// Get current module key from activeTab
	const getCurrentModuleKey = () => {
		const currentNav = navItems.find((item) => item.label === activeTab);
		return currentNav ? currentNav.key : 'brandfence';
	};

	// Generate right nav items with dynamic routes based on active left tab
	const getRightNavItems = () => {
		const moduleKey = getCurrentModuleKey();
		const template =
			rightNavTemplates[moduleKey] || rightNavTemplates.brandfence;
		return template.map((item) => ({
			...item,
			route: `/${moduleKey}/${item.path}`,
			dropdownItems: item.dropdownItems?.map(dropItem => ({
				...dropItem,
				route: `/${moduleKey}/${dropItem.path}`
			}))
		}));
	};

	// Sync active tabs with current location
	useEffect(() => {
		const pathSegments = location.pathname.split('/').filter(Boolean);

		if (pathSegments.length >= 1) {
			const module = pathSegments[0]; // e.g., 'brandfence', 'breachfence'

			// Find and set the active left tab
			const leftMatch = navItems.find(
				(item) => item.key === module.toLowerCase()
			);
			if (leftMatch) {
				setActiveTab(leftMatch.label);
			}

			// Find and set the active right tab using the module-specific template
			if (pathSegments.length >= 2) {
				const subRoute = pathSegments[1]; // e.g., 'dashboard', 'threat-intelligence'
				const moduleKey = module ? module.toLowerCase() : 'brandfence';
				const template =
					rightNavTemplates[moduleKey] || rightNavTemplates.brandfence;
				
				// Check main nav items
				const rightMatch = template.find((item) => item.path === subRoute);
				if (rightMatch) {
					setActiveRightTab(rightMatch.label);
				} else {
					// Check dropdown items
					for (const item of template) {
						if (item.dropdownItems) {
							const dropdownMatch = item.dropdownItems.find(
								(dropItem) => dropItem.path === subRoute
							);
							if (dropdownMatch) {
								setActiveRightTab(item.label);
								break;
							}
						}
					}
				}
			} else {
				setActiveRightTab('Dashboard');
			}
		}
	}, [location.pathname, navItems, rightNavTemplates]);

	// Hardcoded notification click handler
	const handleNotificationClick = () => {
		console.log('Notification clicked');
	};

	// Navigation handler for left nav items
	const handleLeftNavClick = (label, route) => {
		setActiveTab(label);
		setActiveRightTab('Dashboard'); // Reset to Dashboard when switching modules
		setOpenDropdown(null); // Close any open dropdown
		navigate(route);
	};

	// Navigation handler for right nav items
	const handleRightNavClick = (label, route, hasDropdown) => {
		if (hasDropdown) {
			setOpenDropdown(openDropdown === label ? null : label);
		} else {
			setActiveRightTab(label);
			setOpenDropdown(null);
			navigate(route);
		}
	};

	// Handle dropdown item click
	const handleDropdownItemClick = (parentLabel, itemRoute) => {
		setActiveRightTab(parentLabel);
		setOpenDropdown(null);
		navigate(itemRoute);
	};

	const rightNavItems = getRightNavItems();

	return (
		<>
			<nav
				className={`text-gray-300 flex items-center justify-between relative`}
				style={{ fontFamily: config.fontFamily }}
			>
				{/* Left Section with curved transition */}
				<div className={`flex items-center ${config.leftBgColor}`}>
					{/* Logo */}
					<div className='flex items-center px-4 py-3'>
						<div className='flex items-center font-bold text-white'>
							<div className='flex flex-col leading-tight'>
								<img
									src={logo}
									alt='BLACK FENCE'
									className={config.logoHeight}
								/>
							</div>
						</div>
					</div>

					{/* Main Nav Items with rounded background */}
					<div
						className={`${config.navItemsBgColor} rounded-full flex items-center px-1 py-1.5 mr-2`}
					>
						{navItems.map((item, index) => (
							<button
								key={index}
								onClick={() => handleLeftNavClick(item.label, item.route)}
								className={`px-4 py-1.5 rounded-full font-medium transition-all ${
									activeTab === item.label
										? `${config.activeNavTextColor}`
										: `${config.inactiveNavTextColor} hover:text-white`
								}`}
								style={{
									fontSize: config.fontSize,
									lineHeight: '20px',
									letterSpacing: '0%',
									fontWeight: config.fontWeight,
									background:
										activeTab === item.label
											? 'linear-gradient(89.91deg, #033884 0.07%, #2997FF 112.76%)'
											: 'transparent',
									color:
										activeTab === item.label
											? '#FFFFFF'
											: config.inactiveNavTextColor || '#6B7280',
								}}
							>
								{item.label}
							</button>
						))}
					</div>

					{/* Curved transition element */}
					{config.showCurvedTransition && (
						<div className='relative h-full' style={{ width: '30px' }}>
							<div className='relative w-[62px] h-[62px] bg-gray-100'>
								<svg
									className='absolute top-0 w-full h-full right-2'
									viewBox='0 0 32 56'
									preserveAspectRatio='none'
								>
									<path d='M16 0 A16 28 0 0 1 16 56 H0 V0 Z' fill='black' />
								</svg>
							</div>
						</div>
					)}
				</div>

				{/* Right Section with light background */}
				<div
					className={`flex-1 ${config.rightBgColor} flex items-center justify-between px-4 py-3 ml-7`}
				>
					{/* Right Nav Items */}
					<div className='flex items-center space-x-8' ref={dropdownRef}>
						{rightNavItems.map((item, index) => (
							<div key={index} className='relative'>
								<button
									onClick={() => handleRightNavClick(item.label, item.route, item.hasDropdown)}
									className='relative flex items-center font-medium group'
									style={{
										fontSize: config.fontSize,
										lineHeight: '20px',
										letterSpacing: '0%',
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
												openDropdown === item.label ? 'rotate-180' : ''
											} ${
												activeRightTab === item.label
													? config.rightNavActiveColor
													: config.rightNavInactiveColor
											}`}
										/>
									)}
									{activeRightTab === item.label && (
										<div
											className={`absolute -bottom-3 left-0 right-0 h-0.5 ${config.rightNavActiveColor.replace(
												'text-',
												'bg-'
											)}`}
										></div>
									)}
								</button>

								{/* Dropdown Menu */}
								{item.hasDropdown && openDropdown === item.label && (
									<div className='absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-1'>
										{item.dropdownItems?.map((dropItem, dropIndex) => (
											<button
												key={dropIndex}
												onClick={() => handleDropdownItemClick(item.label, dropItem.route)}
												className='block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors'
												style={{
													fontSize: config.fontSize,
													lineHeight: '20px',
													letterSpacing: '0%',
													fontWeight: config.fontWeight,
												}}
											>
												{dropItem.label}
											</button>
										))}
									</div>
								)}
							</div>
						))}
					</div>

					{/* User controls */}
					<div className='flex items-center space-x-4'>
						{/* Notifications */}
						<button
							onClick={handleNotificationClick}
							className='relative p-2 transition-colors rounded-lg hover:bg-gray-200'
						>
							<Bell className={`w-5 h-5 ${config.notificationIconColor}`} />
						</button>

						{/* User Menu */}
						<div className='relative'>
							<button
								onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
								className={`${config.avatarSize} ${config.userAvatarBgColor} text-white rounded-full flex items-center justify-center font-medium hover:opacity-90 transition-opacity`}
								style={{
									fontSize: config.fontSize,
									lineHeight: '20px',
									letterSpacing: '0%',
									fontWeight: config.fontWeight,
								}}
							>
								AK
							</button>

							{isUserMenuOpen && (
								<div className='absolute right-0 z-50 w-48 py-1 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg'>
									<a
										href='#'
										className='block px-4 py-2 text-gray-700 hover:bg-gray-100'
										style={{
											fontSize: config.fontSize,
											lineHeight: '20px',
											letterSpacing: '0%',
											fontWeight: config.fontWeight,
										}}
									>
										Profile
									</a>
									<a
										href='#'
										className='block px-4 py-2 text-gray-700 hover:bg-gray-100'
										style={{
											fontSize: config.fontSize,
											lineHeight: '20px',
											letterSpacing: '0%',
											fontWeight: config.fontWeight,
										}}
									>
										Settings
									</a>
									<hr className='my-1 border-gray-200' />
									<button
										onClick={() => {
											localStorage.setItem('isAuthenticated', 'false');
											window.location.href = '/'; // Redirect to login
										}}
										className='block w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100'
										style={{
											fontSize: config.fontSize,
											lineHeight: '20px',
											letterSpacing: '0%',
											fontWeight: config.fontWeight,
										}}
									>
										Logout
									</button>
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