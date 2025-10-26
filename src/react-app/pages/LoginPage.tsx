import { useState } from 'react';
import { Truck, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useUser } from '@/react-app/hooks/useUser';
import Layout from '@/react-app/components/Layout';
import type { UserRole } from '@/shared/types';

export default function LoginPage() {
  const { updateUser } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('client');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Demo login - in real app this would call your authentication API
    setTimeout(() => {
      const demoUser = {
        id: '1',
        email,
        name: email.split('@')[0].replace(/[^a-zA-Z ]/g, '').replace(/\b\w/g, l => l.toUpperCase()),
        role: selectedRole,
        company: selectedRole === 'client' ? 'Demo Construction Co.' : selectedRole === 'driver' ? 'Independent Hauler' : 'HaulForce Admin',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      
      updateUser(demoUser);
      
      // Redirect based on role
      switch (selectedRole) {
        case 'client':
          window.location.href = '/client';
          break;
        case 'driver':
          window.location.href = '/driver';
          break;
        case 'admin':
        case 'dispatcher':
          window.location.href = '/admin';
          break;
        default:
          window.location.href = '/';
      }
      
      setLoading(false);
    }, 1500);
  };

  const demoCredentials = [
    { role: 'client', email: 'site.manager@demo.com', label: 'Site Manager' },
    { role: 'driver', email: 'truck.driver@demo.com', label: 'Truck Driver' },
    { role: 'admin', email: 'admin@demo.com', label: 'Administrator' },
  ];

  return (
    <Layout showNavigation={false}>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-600 to-red-600 p-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <Truck className="h-8 w-8 text-white" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">Welcome to HaulForce</h1>
              <p className="text-orange-100">Sign in to access your dashboard</p>
            </div>

            {/* Demo Account Selector */}
            <div className="p-6 bg-slate-50 border-b">
              <p className="text-sm text-slate-600 mb-3">Demo Login - Select your role:</p>
              <div className="grid grid-cols-3 gap-2">
                {demoCredentials.map((cred) => (
                  <button
                    key={cred.role}
                    onClick={() => {
                      setSelectedRole(cred.role as UserRole);
                      setEmail(cred.email);
                      setPassword('demo123');
                    }}
                    className={`text-xs p-2 rounded-lg border transition-all ${
                      selectedRole === cred.role
                        ? 'bg-orange-600 text-white border-orange-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-orange-300'
                    }`}
                  >
                    {cred.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-12 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 rounded-lg hover:from-orange-700 hover:to-red-700 transition-all duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Signing In...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="px-8 pb-6 text-center space-y-3">
              <p className="text-sm text-slate-500">
                Don't have an account? Create one now:
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a 
                  href="/register/client" 
                  className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 font-medium text-sm transition-colors"
                >
                  Register as Client
                </a>
                <a 
                  href="/register/driver" 
                  className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 font-medium text-sm transition-colors"
                >
                  Register as Driver
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
