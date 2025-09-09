import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, Heart, Shield, Bell, Clock, AlertTriangle, CheckCircle, Calendar } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import LoginModal from '../auth/LoginModal';
import { dashboardService } from '../../services/dashboardService';
import { Notification } from '../../types/dashboard';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Check if we're on any dashboard page (including executive dashboard)
  const isAnyDashboardPage = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/executive-dashboard');

  const navigation = [
    { name: 'Home', href: '/', current: location.pathname === '/' },
    { name: 'Find Trials', href: '/trials', current: location.pathname === '/trials' },
    // Don't show Dashboard navigation item on dashboard pages themselves
    ...(user && (user.role === 'project_manager' || user.role === 'admin') && !isAnyDashboardPage ? [{
      name: 'Dashboard', href: '/dashboard', current: location.pathname.startsWith('/dashboard')
    }] : []),
    // Executive Dashboard navigation
    ...(user && (user.role === 'executive' || user.role === 'admin') && !isAnyDashboardPage ? [{
      name: 'Executive Dashboard', href: '/executive-dashboard', current: location.pathname.startsWith('/executive-dashboard')
    }] : []),
    { name: 'About', href: '/about', current: location.pathname === '/about' },
    { name: 'Contact', href: '/contact', current: location.pathname === '/contact' },
  ];

  // Load notifications for the current user
  useEffect(() => {
    const loadNotifications = async () => {
      if (user?.id) {
        try {
          const [userNotifications, count] = await Promise.all([
            dashboardService.getNotifications(user.id),
            dashboardService.getUnreadNotificationCount(user.id)
          ]);
          setNotifications(userNotifications);
          setUnreadCount(count);
        } catch (error) {
          console.error('Error loading notifications:', error);
        }
      }
    };

    loadNotifications();
    
    // Refresh notifications every 30 seconds
    const interval = setInterval(loadNotifications, 30000);
    return () => clearInterval(interval);
  }, [user?.id]);

  // Close notification dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isNotificationOpen && !target.closest('.notification-dropdown') && !target.closest('.notification-button')) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isNotificationOpen]);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate('/'); // Redirect to home page after logout
  };

  const handleNotificationClick = async (notification: Notification) => {
    // Mark as read
    if (!notification.isRead) {
      await dashboardService.markNotificationAsRead(notification.id);
      setNotifications(prev => prev.map(n => 
        n.id === notification.id ? { ...n, isRead: true } : n
      ));
      setUnreadCount(prev => Math.max(0, prev - 1));
    }

    // Navigate to action URL if provided
    if (notification.actionUrl) {
      navigate(notification.actionUrl);
    }

    setIsNotificationOpen(false);
  };

  const handleMarkAllAsRead = async () => {
    if (user?.id) {
      await dashboardService.markAllNotificationsAsRead(user.id);
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
    }
  };

  const getNotificationIcon = (notification: Notification) => {
    switch (notification.type) {
      case 'task':
        return <CheckCircle className="h-4 w-4" />;
      case 'alert':
        return <AlertTriangle className="h-4 w-4" />;
      case 'reminder':
        return <Calendar className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getNotificationColor = (notification: Notification) => {
    if (notification.isImportant) {
      return notification.type === 'alert' ? 'text-red-600' : 'text-blue-600';
    }
    return 'text-slate-600';
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) {
      return `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else {
      return `${diffDays}d ago`;
    }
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
                  {/* Notification Bell */}
                  <div className="relative">
                    <button
                      onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                      className="notification-button relative p-2 text-red-100 hover:text-white transition-colors duration-200"
                    >
                      <Bell className="h-5 w-5" />
                      {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-yellow-500 text-red-900 text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                          {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                      )}
                    </button>

                    {/* Notification Dropdown */}
                    {isNotificationOpen && (
                      <div className="notification-dropdown absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-slate-200 z-50 max-h-96 overflow-hidden">
                        <div className="p-4 border-b border-slate-200 bg-slate-50">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">Notifications</h3>
                            {unreadCount > 0 && (
                              <button
                                onClick={handleMarkAllAsRead}
                                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                              >
                                Mark all as read
                              </button>
                            )}
                          </div>
                        </div>
                        
                        <div className="max-h-80 overflow-y-auto">
                          {notifications.length > 0 ? (
                            notifications.slice(0, 10).map((notification) => (
                              <div
                                key={notification.id}
                                onClick={() => handleNotificationClick(notification)}
                                className={`p-4 border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors ${
                                  !notification.isRead ? 'bg-blue-50' : ''
                                }`}
                              >
                                <div className="flex items-start space-x-3">
                                  <div className={`mt-1 ${getNotificationColor(notification)}`}>
                                    {getNotificationIcon(notification)}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between">
                                      <h4 className={`text-sm font-medium ${
                                        !notification.isRead ? 'text-slate-900' : 'text-slate-700'
                                      }`}>
                                        {notification.title}
                                      </h4>
                                      <span className="text-xs text-slate-500 ml-2 flex-shrink-0">
                                        {formatTimeAgo(notification.createdAt)}
                                      </span>
                                    </div>
                                    <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                                      {notification.message}
                                    </p>
                                    {notification.actionLabel && (
                                      <span className="inline-block mt-2 text-xs text-blue-600 font-medium">
                                        {notification.actionLabel} →
                                      </span>
                                    )}
                                    {!notification.isRead && (
                                      <div className="absolute right-2 top-4">
                                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="p-8 text-center text-slate-500">
                              <Bell className="h-8 w-8 mx-auto mb-2 text-slate-400" />
                              <p className="text-sm">No notifications</p>
                            </div>
                          )}
                        </div>
                        
                        {notifications.length > 10 && (
                          <div className="p-3 border-t border-slate-200 bg-slate-50 text-center">
                            <span className="text-sm text-slate-600">
                              Showing 10 of {notifications.length} notifications
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <Link
                    to={
                      user.role === 'project_manager' ? '/dashboard' :
                      user.role === 'executive' ? '/executive-dashboard' :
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
              {user && !isAnyDashboardPage && (
                <Link
                  to={
                    user.role === 'project_manager' ? '/dashboard' :
                    user.role === 'executive' ? '/executive-dashboard' :
                    user.role === 'professional' ? '/professional-portal' : 
                    '/patient-portal'
                  }
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 text-base font-medium text-red-100 hover:text-white hover:bg-red-600 rounded-md transition-colors duration-200"
                >
                  {user.role === 'project_manager' ? 'Dashboard' : 
                   user.role === 'executive' ? 'Executive Dashboard' : 'My Portal'}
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