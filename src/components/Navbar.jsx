import { useState, useRef, useEffect } from "react";
import { TiHome } from "react-icons/ti";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { CiSearch, CiUser } from "react-icons/ci";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SiCodechef } from "react-icons/si";
import { ShoppingCart } from "lucide-react";
import {
  UserLock,
  ChevronDown,
  Users,
  Menu as MenuIcon,
  UserCog,
  CreditCard,
} from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isAdminDropdownOpen, setIsAdminDropdownOpen] = useState(false);
  const location = useLocation();
  const profileDropdownRef = useRef(null);
  const adminDropdownRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target) &&
        adminDropdownRef.current &&
        !adminDropdownRef.current.contains(event.target)
      ) {
        setIsProfileDropdownOpen(false);
        setIsAdminDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
    setIsAdminDropdownOpen(false);
  };

  const toggleAdminDropdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdminDropdownOpen(!isAdminDropdownOpen);
    setIsProfileDropdownOpen(false);
  };

  const handleSignOut = () => {
    console.log("Signing out...");
  };

  const navItems = [
    {
      name: "Home",
      path: "/",
      current: location.pathname === "/",
      icon: TiHome,
    },
    {
      name: "Daily Info",
      path: "/daily-info",
      current: location.pathname === "/daily-info",
      icon: IoIosInformationCircleOutline,
    },
    {
      name: "Search",
      path: "/search",
      current: location.pathname === "/search",
      icon: CiSearch,
    },
    {
      name: "Staff",
      path: "/staff",
      current: location.pathname === "/staff",
      icon: CiUser,
    },
    {
      name: "Cart",
      path: "/cart",
      current: location.pathname === "/cart",
      icon: ShoppingCart,
    },
  ];

  const profileItems = [
    { name: "User Profile", path: "/user-profile" },
    { name: "Sign Out", action: handleSignOut },
  ];

  const adminItems = [
    {
      name: "Student Management",
      path: "/admin/students",
      icon: Users,
      description: "Manage student accounts and information",
    },
    {
      name: "Menu Management",
      path: "/admin/menu",
      icon: MenuIcon,
      description: "Manage food items and categories",
    },
    {
      name: "Staff Management",
      path: "/admin/staff-management",
      icon: UserCog,
      description: "Manage staff accounts and permissions",
    },
    {
      name: "Transaction Data",
      path: "/admin/transactions",
      icon: CreditCard,
      description: "View and analyze transaction history",
    },
  ];

  // Check if current path starts with /admin
  const isAdminPath = location.pathname.startsWith("/admin");

  return (
    <nav className="sticky top-0 z-50 bg-gray-900 border-b border-gray-700 shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Left side: Logo + App Name + Mobile menu button */}
          <div className="flex items-center">
            {/* Mobile menu button */}
            <div className="flex items-center sm:hidden mr-3">
              <button
                type="button"
                onClick={toggleMobileMenu}
                className="relative inline-flex items-center justify-center rounded-lg p-2 text-gray-400 hover:bg-[#22C39B]/10 hover:text-[#22C39B] focus:outline-2 focus:outline-[#22C39B] cursor-pointer transition-all duration-300 ease-out"
                aria-expanded={isMobileMenuOpen}
              >
                <span className="absolute -inset-0.5"></span>
                <span className="sr-only">Open main menu</span>
                {!isMobileMenuOpen ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="size-6 transition-transform duration-300"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="size-6 transition-transform duration-300"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 18 18 6M6 6l12 12"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            </div>
            {/* Logo and App Name */}
            <div className="flex items-center">
              <NavLink
                to="/"
                className="flex items-center space-x-3 hover:cursor-pointer group transition-all duration-300"
              >
                <div className="relative">
                  <SiCodechef className="text-[#22C39B] text-2xl sm:text-3xl transition-all duration-500 group-hover:scale-110" />
                </div>
                <span className="text-[#22C39B] font-bold text-xl sm:text-2xl tracking-tight transition-all duration-300">
                  CanteenApp
                </span>
              </NavLink>
            </div>
          </div>

          {/* Center: Desktop navigation */}
          <div className="hidden sm:flex flex-1 justify-center">
            <div className="flex space-x-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ease-out flex items-center space-x-2 cursor-pointer group ${
                      item.current
                        ? "text-white bg-gradient-to-br from-[#22C39B] to-[#1DA58A] shadow-lg shadow-[#22C39B]/20"
                        : "text-gray-300 hover:text-white hover:bg-gray-800"
                    }`}
                    aria-current={item.current ? "page" : undefined}
                  >
                    <IconComponent
                      className={`size-5 transition-transform duration-300 ${
                        item.current
                          ? "scale-110"
                          : "group-hover:scale-110 group-hover:text-[#22C39B]"
                      }`}
                    />
                    <span className="transition-all duration-300">
                      {item.name}
                    </span>
                    {item.current && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-white/40 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right side: Admin Panel and Profile dropdown */}
          <div className="flex items-center space-x-4">
            {/* Admin Panel Button */}
            <div className="relative" ref={adminDropdownRef}>
              <button
                onClick={toggleAdminDropdown}
                className={`flex items-center space-x-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ease-out cursor-pointer group ${
                  isAdminPath
                    ? "text-white bg-gradient-to-br from-[#22C39B] to-[#1DA58A] shadow-lg shadow-[#22C39B]/20"
                    : "text-gray-300 hover:text-white hover:bg-gray-800"
                }`}
              >
                <UserLock className="size-5 transition-transform duration-300 group-hover:scale-110" />
                <span>Admin Panel</span>
                <ChevronDown
                  className={`size-4 transition-transform duration-300 ${
                    isAdminDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Admin Dropdown Menu */}
              <div
                className={`absolute right-0 z-50 mt-3 w-72 origin-top-right rounded-xl bg-gray-800 border border-gray-700 py-2 shadow-2xl shadow-black/30 font-inter transition-all duration-300 ease-out transform ${
                  isAdminDropdownOpen
                    ? "opacity-100 scale-100 translate-y-0"
                    : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                }`}
              >
                <div className="px-4 py-3 border-b border-gray-700">
                  <p className="text-sm font-semibold text-white">
                    Administration Dashboard
                  </p>
                  <p className="text-xs text-gray-400">
                    Manage canteen operations
                  </p>
                </div>

                <div className="py-2">
                  {adminItems.map((item) => {
                    const IconComponent = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        className={`flex items-start space-x-3 px-4 py-3 text-sm transition-all duration-200 cursor-pointer group ${
                          isActive
                            ? "bg-[#22C39B]/20 text-[#22C39B] border-l-4 border-[#22C39B]"
                            : "text-gray-200 hover:bg-[#22C39B]/10 hover:text-[#22C39B]"
                        }`}
                        onClick={() => setIsAdminDropdownOpen(false)}
                      >
                        <IconComponent className="size-5 mt-0.5 transition-transform duration-200 group-hover:scale-110" />
                        <div className="flex-1">
                          <span className="font-medium block">{item.name}</span>
                          <span className="text-xs text-gray-400 mt-0.5">
                            {item.description}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Profile Dropdown */}
            <div className="relative" ref={profileDropdownRef}>
              <button
                onClick={toggleProfileDropdown}
                className="relative flex rounded-full focus:outline-2 focus:outline-[#22C39B] transition-all duration-300 ease-out cursor-pointer group"
              >
                <span className="absolute -inset-1.5 rounded-full bg-[#22C39B]/0 group-hover:bg-[#22C39B]/10 transition-all duration-300" />
                <span className="sr-only">Open user menu</span>
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt="User profile"
                    className="size-8 rounded-full bg-gray-800 border-2 border-gray-600 transition-all duration-300 group-hover:scale-110 group-hover:border-[#22C39B]/30"
                  />
                  <div className="absolute -bottom-1 -right-1 size-3 bg-green-500 rounded-full border-2 border-gray-900" />
                </div>
              </button>

              {/* Profile Dropdown Menu */}
              <div
                className={`absolute right-0 z-50 mt-3 w-56 origin-top-right rounded-xl bg-gray-800 border border-gray-700 py-2 shadow-2xl shadow-black/30 font-inter transition-all duration-300 ease-out transform ${
                  isProfileDropdownOpen
                    ? "opacity-100 scale-100 translate-y-0"
                    : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                }`}
              >
                <div className="px-3 py-2 border-b border-gray-700">
                  <p className="text-sm font-semibold text-white">John Doe</p>
                  <p className="text-xs text-gray-400">admin@canteenapp.com</p>
                </div>

                <div className="py-1">
                  {profileItems.map((item) =>
                    item.path ? (
                      <Link
                        key={item.name}
                        to={item.path}
                        className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-200 hover:bg-[#22C39B]/10 hover:text-[#22C39B] transition-all duration-200 cursor-pointer group"
                        onClick={() => setIsProfileDropdownOpen(false)}
                      >
                        <CiUser className="size-4 transition-transform duration-200 group-hover:scale-110" />
                        <span className="transition-all duration-200 font-medium">
                          {item.name}
                        </span>
                      </Link>
                    ) : (
                      <button
                        key={item.name}
                        onClick={() => {
                          item.action();
                          setIsProfileDropdownOpen(false);
                        }}
                        className="flex items-center space-x-3 w-full px-4 py-3 text-left text-sm text-gray-200 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 cursor-pointer group"
                      >
                        <svg
                          className="size-4 transition-transform duration-200 group-hover:scale-110"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                          />
                        </svg>
                        <span className="transition-all duration-200 font-medium">
                          {item.name}
                        </span>
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`sm:hidden border-t border-gray-700 bg-gray-900 transition-all duration-500 ease-out overflow-hidden ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-4 space-y-2">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-4 rounded-xl px-4 py-4 text-base font-medium transition-all duration-300 ease-out cursor-pointer group ${
                  item.current
                    ? "bg-gradient-to-r from-[#22C39B] to-[#1DA58A] text-white shadow-lg"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
                aria-current={item.current ? "page" : undefined}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <IconComponent
                  className={`size-6 transition-transform duration-300 ${
                    item.current ? "scale-110" : "group-hover:scale-110"
                  }`}
                />
                <span className="transition-all duration-300 font-semibold">
                  {item.name}
                </span>
              </Link>
            );
          })}
  
          {/* Mobile Admin Panel */}
          <div className="border-t border-gray-700 pt-2">
            <div className="mb-2">
              <p className="text-sm font-semibold text-gray-400 px-4 py-2">
                Admin Panel
              </p>
              {adminItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="flex items-center space-x-4 rounded-xl px-4 py-4 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-all duration-300 cursor-pointer group"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <IconComponent className="size-6 transition-transform duration-300 group-hover:scale-110" />
                    <div>
                      <span className="font-semibold block">{item.name}</span>
                      <span className="text-xs text-gray-400">
                        {item.description}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-gray-700">
              <Link
                to="/user-profile"
                className="flex items-center space-x-4 rounded-xl px-4 py-4 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-all duration-300 cursor-pointer group"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <CiUser className="size-6 transition-transform duration-300 group-hover:scale-110" />
                <span className="font-semibold">User Profile</span>
              </Link>

              <button
                onClick={() => {
                  handleSignOut();
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center space-x-4 w-full rounded-xl px-4 py-4 text-left text-base font-medium text-gray-300 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300 cursor-pointer group"
              >
                <svg
                  className="size-6 transition-transform duration-300 group-hover:scale-110"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                <span className="font-semibold">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
