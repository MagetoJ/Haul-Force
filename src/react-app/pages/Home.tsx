import { Truck, Clock, Shield, MapPin, Users, BarChart3, CheckCircle } from 'lucide-react';
import Layout from '@/react-app/components/Layout';

export default function Home() {
  return (
    <Layout showNavigation={true}>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Construction Logistics
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
                  Simplified
                </span>
              </h1>
              <p className="text-xl text-slate-300 mt-6 leading-relaxed">
                Connect construction sites with qualified carriers instantly. 
                Book trucks, track deliveries, and manage compliance all in one platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <a
                  href="/register/client"
                  className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-lg hover:from-orange-700 hover:to-red-700 transition-all duration-300 font-semibold text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Start as Client
                </a>
                <a
                  href="/register/driver"
                  className="border-2 border-white/30 text-white px-8 py-4 rounded-lg hover:bg-white/10 transition-all duration-300 font-semibold text-center"
                >
                  Drive with Us
                </a>
              </div>
              
              <div className="mt-4 text-center">
                <p className="text-slate-400 text-sm">
                  Already have an account?{' '}
                  <a href="/login" className="text-orange-400 hover:text-orange-300 font-medium">
                    Sign in here
                  </a>
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-3xl p-8 backdrop-blur-sm">
                <div className="bg-white/10 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-500 w-3 h-3 rounded-full animate-pulse"></div>
                    <span className="text-slate-300">Live Tracking Active</span>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <Truck className="h-5 w-5 text-orange-400" />
                      <span className="font-medium">Truck #247</span>
                    </div>
                    <p className="text-sm text-slate-300">10 tons gravel • ETA: 15 mins</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Everything You Need for Construction Logistics
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              From instant quotes to real-time tracking and compliance management, 
              HaulForce streamlines your entire logistics workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 group">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Instant Quotes</h3>
              <p className="text-slate-600">
                Get upfront pricing based on material type, quantity, and route. 
                No waiting for callbacks or hidden fees.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 group">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Live Tracking</h3>
              <p className="text-slate-600">
                Track your deliveries in real-time with precise GPS location, 
                ETA updates, and driver contact information.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 group">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Full Compliance</h3>
              <p className="text-slate-600">
                FMCSA-compliant HOS tracking, digital DVIR, and automated 
                auditing for all safety and regulatory requirements.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 group">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Verified Drivers</h3>
              <p className="text-slate-600">
                All drivers are pre-screened with valid CDLs, insurance, 
                and safety ratings for reliable, professional service.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 group">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Digital Proof</h3>
              <p className="text-slate-600">
                Instant digital proof of delivery with photos, signatures, 
                and timestamps for complete documentation.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 group">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Analytics Dashboard</h3>
              <p className="text-slate-600">
                Comprehensive reporting on delivery performance, costs, 
                and compliance metrics to optimize your operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Logistics?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Join hundreds of construction companies already using HaulForce 
            to streamline their material deliveries.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/register/client"
              className="bg-white text-orange-600 px-8 py-4 rounded-lg hover:bg-orange-50 transition-colors font-semibold inline-flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              <span>Join as Client</span>
              <Truck className="h-5 w-5" />
            </a>
            <a
              href="/register/driver"
              className="bg-orange-700 text-white px-8 py-4 rounded-lg hover:bg-orange-800 transition-colors font-semibold inline-flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              <span>Join as Driver</span>
              <Truck className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-to-r from-orange-600 to-red-600 p-2 rounded-lg">
                  <Truck className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold">HaulForce</span>
              </div>
              <p className="text-slate-400">
                The future of construction logistics is here.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Client Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Driver App</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Admin Portal</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Live Tracking</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Analytics</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 HaulForce. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </Layout>
  );
}
