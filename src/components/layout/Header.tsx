import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, Heart, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import LoginModal from '../auth/LoginModal';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/', current: location.pathname === '/' },
    { name: 'Find Trials', href: '/trials', current: location.pathname === '/trials' },
    ...(user && (user.role === 'project_manager' || user.role === 'admin') ? [{
      name: 'Dashboard', href: '/dashboard', current: location.pathname.startsWith('/dashboard')
    }] : []),
    { name: 'About', href: '/about', current: location.pathname === '/about' },
    { name: 'Contact', href: '/contact', current: location.pathname === '/contact' },
  ];

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="bg-red-700 shadow-sm border-b border-red-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2 group">
                <div className="bg-white rounded-lg p-2 group-hover:bg-red-50 transition-colors duration-200">
                  <Heart className="h-6 w-6 text-red-700" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-xl font-bold text-white">Cancer Trials Ireland</h1>
                  <p className="text-xs text-red-100">Advancing Cancer Care Through Research</p>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                    item.current
                      ? 'text-white bg-red-600'
                      : 'text-red-100 hover:text-white hover:bg-red-600'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <Link
                    to={
                      user.role === 'project_manager' ? '/dashboard' :
                      user.role === 'professional' ? '/professional-portal' : 
                      '/patient-portal'
                    }
                    className="hidden sm:flex items-center space-x-2 px-3 py-2 text-sm font-medium text-red-100 hover:text-white transition-colors duration-200"
                  >
                    <User className="h-4 w-4" />
                    <span>{user.firstName}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-sm font-medium text-red-200 hover:text-white transition-colors duration-200"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="bg-white text-red-700 px-4 py-2 text-sm font-medium rounded-md hover:bg-red-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-700"
                >
                  Sign In
                </button>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-red-100 hover:text-white hover:bg-red-600 transition-colors duration-200"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-red-800 bg-red-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 ${
                    item.current
                      ? 'text-white bg-red-600'
                      : 'text-red-100 hover:text-white hover:bg-red-600'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              {user && (
                <Link
                  to={
                    user.role === 'project_manager' ? '/dashboard' :
                    user.role === 'professional' ? '/professional-portal' : 
                    '/patient-portal'
                  }
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 text-base font-medium text-red-100 hover:text-white hover:bg-red-600 rounded-md transition-colors duration-200"
                >
                  {user.role === 'project_manager' ? 'Dashboard' : 'My Portal'}
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </>
  );
};

export default Header;