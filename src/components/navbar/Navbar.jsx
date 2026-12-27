import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import SuccessToaster from '../common/Toaster/SuccessToaster';
import ErrorToaster from '../common/Toaster/ErrorToaster';
import useCurrentUser from '../../hooks/useCurrentUser';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { user, signOutUser } = useAuth();
  const navigate = useNavigate();
  const { currentUser } = useCurrentUser();
  const reduceMotion = useReducedMotion();
  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/jobs', label: 'Find a Job' },
    { to: '/recruiters', label: 'Recruiters' },
    { to: '/candidates', label: 'Candidates' },
    { to: '/contact', label: 'Contact' },
    { to: '/pricing', label: 'Pricing Plan' },
  ];
  const renderNavItems = () => navItems.map(({ to, label }) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) => isActive
        ? 'block py-2 px-3 text-white bg-blue-700 rounded-sm lg:bg-transparent lg:text-blue-500 lg:p-0 lg:border-blue-700 lg:border-b-2 lg:pb-1 transition-colors duration-200'
        : 'text-black transition-colors duration-200 hover:text-blue-600'}
      onClick={closeMenu}
    >
      {label}
    </NavLink>
  ));

  const getDashboardPath = (role) => {
    switch (role) {
      case 'admin':
        return '/dashboard/admin/dashboard';
      case 'job seeker':
        return '/dashboard/job-seeker/dashboard';
      case 'recruiter':
        return '/dashboard/recruiter/dashboard';
      default:
        return '/dashboard'; // Default path if role is not recognized
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false); // Close the menu
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const closeDropdown = () => {
    setIsDropdownOpen(false); // Close the dropdown
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleSignOut = () => {
    signOutUser()
      .then(result => {
        SuccessToaster(`${user.displayName} is signed out.`);
        navigate('/login');
      })
      .catch(error => {
        ErrorToaster(error.message);
      });
  };

  return (
    <motion.nav
      initial={reduceMotion ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' }}
      className={`w-full z-50 top-0 start-0 pt-2 transition-[background-color,border-color,box-shadow] duration-200 ${isScrolled ? 'border-b border-gray-200 bg-white/95 shadow-sm' : 'bg-white'}`}
    >
      <div className="max-w-screen-2xl w-11/12 flex flex-wrap items-center justify-between mx-auto p-4">
        <Link to={'/'} className="flex items-center space-x-3 rtl:space-x-reverse">
          <img src="https://jobbox-nextjs-v3.vercel.app/assets/imgs/template/jobhub-logo.svg" className="h-8" alt="Flowbite Logo" />
        </Link>
        <div className="flex items-center sm:gap-6 lg:order-2 space-x-3 lg:space-x-0 rtl:space-x-reverse">
          {user ? (
            <>
              <button
                id="dropdownUserAvatarButton"
                data-dropdown-toggle="dropdownAvatar"
                className="flex text-sm bg-gray-800 rounded-full md:me-0 focus:ring-4 focus:ring-gray-300"
                type="button"
                onClick={toggleDropdown}
              >
                <span className="sr-only">Open user menu</span>
                <img
                  className="w-10 h-10 rounded-full"
                  src={user?.photoURL ? user.photoURL : 'https://i.ibb.co.com/fztydKNS/default-user.jpg'}
                  alt="user photo"
                />
              </button>
              {/* <!-- Dropdown menu --> */}
              <AnimatePresence>
              {isDropdownOpen && <motion.div
                id="dropdownAvatar"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -5, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.99 }}
                transition={{ duration: reduceMotion ? 0 : 0.16 }}
                className="absolute right-0 mt-2 bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44"
                style={{ top: '100%', zIndex: 50 }}
              >
                <div className="px-4 py-3 text-sm text-gray-900">
                  <div>{user?.displayName}</div>
                  <div className="font-medium truncate">{user?.email}</div>
                </div>
                <ul className="py-2 text-sm text-gray-700" aria-labelledby="dropdownUserAvatarButton">
                  <li>
                    <Link
                      to={getDashboardPath(currentUser?.role)}
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={closeDropdown} // Close the dropdown on click
                    >
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/profile-update"
                      className="block px-4 py-2 hover:bg-gray-100"
                      onClick={closeDropdown} // Close the dropdown on click
                    >
                      Profile Update
                    </Link>
                  </li>
                </ul>
                <div className="py-2">
                  <button
                    onClick={() => {
                      handleSignOut();
                      closeDropdown(); // Close the dropdown on sign-out
                    }}
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Sign out
                  </button>
                </div>
              </motion.div>}
              </AnimatePresence>
            </>
          ) : (
            <>
              <Link to={'/register'} className="hidden md:flex underline font-medium">
                Register
              </Link>
              <Link to={'/login'}>
                <button
                  type="button"
                  className="text-white bg-[#3c65f5] hover:bg-[#05264e] font-medium rounded-lg text-sm px-2 sm:px-5 py-3 text-center"
                >
                  Sign In
                </button>
              </Link>
            </>
          )}
          <button
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
            aria-controls="navbar-sticky"
            aria-expanded={isMenuOpen}
            onClick={toggleMenu}
          >
            <span className="sr-only">{isMenuOpen ? 'Close main menu' : 'Open main menu'}</span>
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
            </svg>
          </button>
        </div>
        <div className="hidden items-center justify-between w-full lg:flex lg:w-auto lg:order-1">
          <ul className="flex flex-col p-4 lg:p-0 mt-4 font-medium rounded-lg lg:space-x-8 rtl:space-x-reverse lg:flex-row lg:mt-0 lg:border-0">
            {renderNavItems()}
          </ul>
        </div>
        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.div
              id="navbar-sticky"
              key="mobile-navigation"
              initial={reduceMotion ? false : { opacity: 0, height: 0, y: -5 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={reduceMotion ? { opacity: 1, height: 0 } : { opacity: 0, height: 0, y: -5 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
              className="flex w-full overflow-hidden lg:hidden"
            >
              <ul className="flex flex-col p-4 mt-4 font-medium rounded-lg w-full">
                {renderNavItems()}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
