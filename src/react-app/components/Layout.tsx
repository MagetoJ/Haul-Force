import { ReactNode } from 'react';
import { Truck, Menu, User, Bell, LogOut } from 'lucide-react';
import { useUser } from '@/react-app/hooks/useUser';
import { useState } from 'react';
import WelcomeBanner from './WelcomeBanner';

interface LayoutProps {
  children: ReactNode;
  title?: string;
  showNavigation?: boolean;
}

export default function Layout({ children, title, showNavigation = true }: LayoutProps) {
  const { user, updateUser } = useUser();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleLogout = () => {
    updateUser(null);
    window.location.href = '/';
  };

  const getNavigationItems = () => {
    if (!user) return [];
    
    switch (user.role) {
      case 'client':
        return [
          { href: '/client', label: 'Dashboard' },
          { href: '/book', label: 'Book Truck' },
        ];
      case 'driver':
        return [
          { href: '/driver', label: 'Dashboard' },
        ];
      case 'admin':
      case 'dispatcher':
        return [
          { href: '/admin', label: 'Dashboard' },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <WelcomeBanner />
      {showNavigation && (
        <header className="bg-white shadow-sm border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <div className="flex items-center">
                <a href="/" className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-orange-600 to-red-600 p-2 rounded-lg">
                    <Truck className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-xl font-bold text-slate-900">HaulForce</span>
                </a>
              </div>

              {/* Desktop Navigation */}
              {user && (
                <nav className="hidden md:flex items-center space-x-8">
                  {getNavigationItems().map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              )}

              {/* User Menu */}
              <div className="flex items-center space-x-4">
                {user ? (
                  <>
                    <button className="p-2 text-slate-600 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors">
                      <Bell className="h-5 w-5" />
                    </button>
                    <div className="relative">
                      <button 
                        className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors"
                        onClick={() => setShowMobileMenu(!showMobileMenu)}
                      >
                        <User className="h-5 w-5" />
                        <span className="hidden sm:block">{user.name}</span>
                      </button>
                      {showMobileMenu && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-slate-200">
                          <div className="px-4 py-2 text-sm text-slate-500 border-b border-slate-200">
                            {user.email}
                          </div>
                          {getNavigationItems().map((item) => (
                            <a
                              key={item.href}
                              href={item.href}
                              className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 md:hidden"
                              onClick={() => setShowMobileMenu(false)}
                            >
                              {item.label}
                            </a>
                          ))}
                          <button
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 flex items-center space-x-2"
                          >
                            <LogOut className="h-4 w-4" />
                            <span>Logout</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <a
                    href="/login"
                    className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors font-medium"
                  >
                    Login
                  </a>
                )}
                
                {/* Mobile menu button */}
                <button className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-md hover:bg-slate-100 transition-colors">
                  <Menu className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {title && (
          <div className="bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
            </div>
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
